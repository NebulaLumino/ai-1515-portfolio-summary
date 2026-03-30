import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });
    const { holdings, totalValue, costBasis, investmentGoals, riskTolerance, timeHorizon, dividends, contributions, withdrawals, benchmark, accountType } = await req.json();

    const holdingsText = Array.isArray(holdings)
      ? holdings
          .map(
            (h: { symbol: string; name: string; shares: number; price: number; costBasis: number }) =>
              `- ${h.symbol} (${h.name}): ${h.shares} shares @ $${h.price.toFixed(2)} | Market Value: $${(h.shares * h.price).toFixed(2)} | Cost Basis: $${(h.costBasis || 0).toFixed(2)}`
          )
          .join("\n")
      : holdings || "No holdings provided";

    const prompt = `You are an expert investment portfolio analyst. Generate a comprehensive investment portfolio summary and analysis for the following portfolio:

**Total Portfolio Value:** $${totalValue ? Number(totalValue).toLocaleString() : "N/A"}
**Total Cost Basis:** $${costBasis ? Number(costBasis).toLocaleString() : "N/A"}
**Account Type:** ${accountType || "Taxable Brokerage"}

**Investment Goals:** ${investmentGoals || "Growth"}
**Risk Tolerance:** ${riskTolerance || "Moderate"}
**Time Horizon:** ${timeHorizon || "5-10 years"}

${holdings ? `**Holdings:**
${holdingsText}` : ""}

${dividends ? `**Annual Dividends:** $${Number(dividends).toLocaleString()}` : ""}
${contributions ? `**Annual Contributions:** $${Number(contributions).toLocaleString()}` : ""}
${withdrawals ? `**Annual Withdrawals:** $${Number(withdrawals).toLocaleString()}` : ""}
${benchmark ? `**Benchmark:** ${benchmark}` : ""}

Generate a comprehensive portfolio summary including:
1. **Portfolio Overview** - total value, cost basis, total gain/loss ($ and %)
2. **Asset Allocation Analysis** - stocks vs. bonds vs. cash vs. alternatives breakdown
3. **Sector Exposure** - industry diversification check
4. **Top Holdings Summary** - largest positions and concentration risk
5. **Dividend Income Analysis** - yield, growth, sustainability
6. **Performance Summary** - gain/loss by holding
7. **Risk Assessment** - volatility indicators, beta equivalent, drawdown risk
8. **Portfolio vs. Goals Analysis** - does current allocation match ${investmentGoals || "growth"} goals?
9. **Tax Efficiency Notes** - cost basis, holding periods, tax-loss harvesting opportunities
10. **Rebalancing Recommendations** - what to buy/sell to restore target allocation
11. **Action Items** - 3-5 specific next steps

Format as clean markdown with tables. Use emoji indicators for performance.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const output = completion.choices[0].message.content;
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
