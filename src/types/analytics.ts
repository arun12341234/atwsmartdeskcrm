/**
 * Defines the TypeScript interfaces for the Analytics domain.
 */
import { LucideIcon } from 'lucide-react';

/**
 * Defines the structure for a single Key Performance Indicator (KPI)
 * displayed in a MetricCard.
 */
export interface AnalyticsKPI {
  id: string;
  title: string;
  value: string; // Formatted value (e.g., "$1,234", "1.5h")
  change: string; // Formatted change (e.g., "+12.5%", "-3.1%")
  icon: LucideIcon; // Icon component (e.g., Users, DollarSign)
}

/**
 * Defines a generic data point for time-series charts (Line, Bar).
 */
export interface TimeSeriesDataPoint {
  name: string; // The label (e.g., "Jan", "Feb", "Mon")
  [key: string]: any; // Dynamic data keys (e.g., "revenue": 4000, "sales": 30)
}

/**
 * Defines a generic data point for categorical charts (Pie, Funnel).
 */
export interface CategoricalDataPoint {
  name: string; // The category name (e.g., "Email", "Live Chat")
  value: number; // The numerical value
}

