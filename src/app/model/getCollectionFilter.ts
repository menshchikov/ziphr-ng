import {Params} from "@angular/router";

export const PAGE_SIZE = 5;
export const PAGE_SIZE_PARAM = 'pageSize';
export const PAGE_NUM_PARAM = 'pageNum';

export interface GetCollectionFilter {
  fieldName: string;
  expression: string;
  operator: 'ct' | 'eq';
}

export interface GetCollectionParams {
  // sortField?: string;
  // isAscending?: boolean;
  pageSize?: number;
  pageNumber?: number
  filters?: GetCollectionFilter[]
}

export class FilterHelper {
  static toQueryParams(params: GetCollectionParams): Params {
    const result: Params = {};
    result[PAGE_SIZE_PARAM] = params.pageSize;
    result[PAGE_NUM_PARAM] = params.pageNumber;
    params?.filters?.forEach((f, index) => {
      result['filterField' + index] = f.fieldName;
      result['filterValue' + index] = f.expression;
      result['filterOperator' + index] = f.operator;
    });
    return result;
  }

  static parseQueryParams(params: Params = {}): GetCollectionParams {
    return {
      pageSize: params[PAGE_SIZE_PARAM] ? parseInt(params[PAGE_SIZE_PARAM]) : PAGE_SIZE,
      pageNumber: params[PAGE_NUM_PARAM] ? parseInt(params[PAGE_NUM_PARAM]) : 0,
      filters: this.parseQueryParamsFilters(params),
    };
  }

  static parseQueryParamsFilters(params: Params): GetCollectionFilter[] {
    const result: GetCollectionFilter[] = [];
    let index = 0;
    let key = 'filterField0';
    while (params[key]) {
      result.push({
        fieldName: params[key],
        expression: params['filterValue' + index],
        operator: params['filterOperator' + index]
      });
      index += 1;
      key = 'filterField' + index;
    }
    return result;
  }
}
