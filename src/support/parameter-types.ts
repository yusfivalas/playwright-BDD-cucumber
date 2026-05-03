import { defineParameterType } from '@cucumber/cucumber';

export type SortOrder = 'ascending' | 'descending';

defineParameterType({
  name: 'sortOrder',
  regexp: /ascending|descending/,
  transformer: (s): SortOrder => s as SortOrder,
});
