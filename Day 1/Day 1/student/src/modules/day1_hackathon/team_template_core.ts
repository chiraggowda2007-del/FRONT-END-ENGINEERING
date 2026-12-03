/**
 * ============================================================================
 * SJBIT - ADVANCED FRONTEND ENGINEERING BOOTCAMP (DAY 1 HACKATHON)
 * PAIR ROLE 1 OF 2: LEAD SYSTEM ARCHITECT (MEMBER 1)
 * File: src/modules/day1_hackathon/team_template_core.ts
 *
 * 🎯 MODULES OWNED BY MEMBER 1:
 * - [Mod 02]: Pure Immutable Data Engine ([...spread], {...spread}, .map(), .filter())
 * - [Mod 04]: Strict TypeScript Contracts, Union Literals & Readonly IDs (Zero 'any')
 * - [Mod 05]: Reusable Generic Repository (<T extends Identifiable>) & PaginatedResult<T>
 * - [Mod 08]: Git Branch 'feat/member1-core' & Type Exports for Member 2
 * ============================================================================
 */

// ============================================================================
// [MOD 04]: STRICT TYPE CONTRACTS & LITERAL UNIONS
// ============================================================================

export interface Identifiable {
  readonly id: string;
}

export type OperationalStatus = 'ACTIVE' | 'WARNING' | 'CRITICAL' | 'STANDBY';

export interface TelemetryEntity extends Identifiable {
  readonly id: string;
  unitTag: string;
  metricValue: number;
  status: OperationalStatus;
  alertNotes: string[];
  lastUpdated: string;
}

// ============================================================================
// [MOD 05]: REUSABLE GENERIC REPOSITORY & PAGINATION CONTAINER
// ============================================================================

export interface PaginatedResult<T> {
  items: T[];
  totalRecords: number;
  pageSize: number;
  currentPage: number;
}

export class GenericRepository<T extends Identifiable> {
  private records: T[] = [];

  constructor(initialData: T[] = []) {
    this.records = [...initialData]; // Immutable snapshot clone
  }

  public getAll(): T[] {
    return [...this.records];
  }

  public add(item: T): void {
    this.records = [...this.records, item]; // Pure append
  }

  public update(id: string, patch: Partial<T>): void {
    this.records = this.records.map(record =>
      record.id === id ? { ...record, ...patch } : record
    );
  }

  public paginate(page: number, size: number): PaginatedResult<T> {
    const start = (page - 1) * size;
    return {
      items: this.records.slice(start, start + size),
      totalRecords: this.records.length,
      pageSize: size,
      currentPage: page
    };
  }
}

// ============================================================================
// [MOD 02]: PURE IMMUTABLE BUSINESS LOGIC (ZERO IN-PLACE MUTATIONS)
// ============================================================================

export const evaluateAndTransformImmutably = (
  entities: TelemetryEntity[],
  threshold: number
): TelemetryEntity[] => {
  // Deeply clones nested alertNotes array so original input stays untouched!
  return entities.map(entity => {
    if (entity.metricValue > threshold) {
      return {
        ...entity,
        status: 'CRITICAL' as OperationalStatus,
        alertNotes: [...entity.alertNotes, `Threshold breached (${entity.metricValue} > ${threshold})`],
        lastUpdated: new Date().toLocaleTimeString()
      };
    }
    return entity;
  });
};
