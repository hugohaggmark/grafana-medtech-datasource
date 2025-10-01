import { DataSourceJsonData } from '@grafana/data';
import { DataQuery } from '@grafana/schema';

export interface MyQuery extends DataQuery {
  queryText?: string;
  constant: number;
}

export const DEFAULT_QUERY: Partial<MyQuery> = {
  constant: 6.5,
};

export interface DataPoint {
  Time: number;
  Value: number;
}

export interface DataSourceResponse {
  datapoints: DataPoint[];
}

export interface StudiesResponse {
  studies: Study[];
}

/**
 * These are options configured for each DataSource instance
 */
export interface MyDataSourceOptions extends DataSourceJsonData {
  url?: string;
}

/**
 * Value that is used in the backend, but never sent over HTTP to the frontend
 */
export interface MySecureJsonData {}

export enum ValueReference {
  CS = 'CS',
  Da = 'DA',
  Lo = 'LO',
  Sh = 'SH',
  Tm = 'TM',
  UI = 'UI',
  Pn = 'PN',
  Sq = 'SQ',
  Is = 'IS',
}

export interface StudyInstanceUID {
  vr: ValueReference;
  Value?: string[];
}

export interface Study {
  '0020000D'?: StudyInstanceUID;
}
