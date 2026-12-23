import { BaseFilter } from "./types";

/** Copies a filter with only the BaseFilter fields, dropping the id from a Filter. */
export function toBaseFilter<V>(filter: BaseFilter<V>): BaseFilter<V> {
  return { operator: filter.operator, value: filter.value };
}
