import React from 'react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { getToolBySlug } from '../data/tools';
import { NotFoundPage } from './NotFoundPage';

import { ProfitMarginCalculator } from '../tools/ProfitMarginCalculator';
import { ProfitLossCalculator } from '../tools/ProfitLossCalculator';
import { BreakEvenCalculator } from '../tools/BreakEvenCalculator';
import { ProductPricingCalculator } from '../tools/ProductPricingCalculator';
import { MarkupCalculator } from '../tools/MarkupCalculator';
import { DiscountCalculator } from '../tools/DiscountCalculator';
import { CashFlowCalculator } from '../tools/CashFlowCalculator';
import { BusinessLoanEmiCalculator } from '../tools/BusinessLoanEmiCalculator';
import { RevenueCalculator } from '../tools/RevenueCalculator';
import { BusinessBudgetPlanner } from '../tools/BusinessBudgetPlanner';
import { EmployeeSalaryCalculator } from '../tools/EmployeeSalaryCalculator';
import { FreelanceHourlyRateCalculator } from '../tools/FreelanceHourlyRateCalculator';
import { InvoiceGenerator } from '../tools/InvoiceGenerator';
import { QuotationGenerator } from '../tools/QuotationGenerator';
import { BusinessNameGenerator } from '../tools/BusinessNameGenerator';
import { BarcodeGenerator } from '../tools/BarcodeGenerator';
import { BusinessQrGenerator } from '../tools/BusinessQrGenerator';
import { BusinessExpenseTracker } from '../tools/BusinessExpenseTracker';
import { BusinessStartupCostCalculator } from '../tools/BusinessStartupCostCalculator';
import { BusinessRoiCalculator } from '../tools/BusinessRoiCalculator';
import { SalesTaxEstimator } from '../tools/SalesTaxEstimator';
import { SalesCommissionCalculator } from '../tools/SalesCommissionCalculator';
import { CacCalculator } from '../tools/CacCalculator';
import { ClvCalculator } from '../tools/ClvCalculator';
import { InventoryTurnoverCalculator } from '../tools/InventoryTurnoverCalculator';
import { EcommerceProfitCalculator } from '../tools/EcommerceProfitCalculator';
import { BusinessValuationEstimator } from '../tools/BusinessValuationEstimator';
import { SwotAnalysisGenerator } from '../tools/SwotAnalysisGenerator';
import { BusinessPlanBuilder } from '../tools/BusinessPlanBuilder';
import { RevenueGrowthCalculator } from '../tools/RevenueGrowthCalculator';
import { SalesGrowthCalculator } from '../tools/SalesGrowthCalculator';
import { MarketingRoiCalculator } from '../tools/MarketingRoiCalculator';
import { AdvertisingBudgetCalculator } from '../tools/AdvertisingBudgetCalculator';
import { StockReorderCalculator } from '../tools/StockReorderCalculator';
import { ProjectCostCalculator } from '../tools/ProjectCostCalculator';
import { EmployeeCostCalculator } from '../tools/EmployeeCostCalculator';

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
  'profit-margin-calculator': ProfitMarginCalculator,
  'profit-loss-calculator': ProfitLossCalculator,
  'break-even-calculator': BreakEvenCalculator,
  'product-pricing-calculator': ProductPricingCalculator,
  'markup-calculator': MarkupCalculator,
  'discount-calculator': DiscountCalculator,
  'cash-flow-calculator': CashFlowCalculator,
  'business-loan-emi-calculator': BusinessLoanEmiCalculator,
  'revenue-calculator': RevenueCalculator,
  'business-budget-planner': BusinessBudgetPlanner,
  'employee-salary-calculator': EmployeeSalaryCalculator,
  'freelance-hourly-rate-calculator': FreelanceHourlyRateCalculator,
  'invoice-generator': InvoiceGenerator,
  'quotation-generator': QuotationGenerator,
  'business-name-generator': BusinessNameGenerator,
  'barcode-generator': BarcodeGenerator,
  'business-qr-generator': BusinessQrGenerator,
  'business-expense-tracker': BusinessExpenseTracker,
  'business-startup-cost-calculator': BusinessStartupCostCalculator,
  'business-roi-calculator': BusinessRoiCalculator,
  'sales-tax-estimator': SalesTaxEstimator,
  'sales-commission-calculator': SalesCommissionCalculator,
  'cac-calculator': CacCalculator,
  'clv-calculator': ClvCalculator,
  'inventory-turnover-calculator': InventoryTurnoverCalculator,
  'ecommerce-profit-calculator': EcommerceProfitCalculator,
  'business-valuation-estimator': BusinessValuationEstimator,
  'swot-analysis-generator': SwotAnalysisGenerator,
  'business-plan-builder': BusinessPlanBuilder,
  'revenue-growth-calculator': RevenueGrowthCalculator,
  'sales-growth-calculator': SalesGrowthCalculator,
  'marketing-roi-calculator': MarketingRoiCalculator,
  'advertising-budget-calculator': AdvertisingBudgetCalculator,
  'stock-reorder-calculator': StockReorderCalculator,
  'project-cost-calculator': ProjectCostCalculator,
  'employee-cost-calculator': EmployeeCostCalculator,
};

interface ToolDetailPageProps {
  slug: string;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({ slug }) => {
  const tool = getToolBySlug(slug);
  const ToolComponent = TOOL_COMPONENTS[slug];

  if (!tool || !ToolComponent) {
    return <NotFoundPage />;
  }

  return (
    <ToolPageLayout tool={tool}>
      <ToolComponent />
    </ToolPageLayout>
  );
};
