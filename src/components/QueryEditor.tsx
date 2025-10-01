import React, { ChangeEvent } from 'react';
import { Alert, Combobox, InlineField, Input, LoadingPlaceholder, Menu, Stack } from '@grafana/ui';
import { QueryEditorProps } from '@grafana/data';
import { DataSource } from '../datasource';
import { MyDataSourceOptions, MyQuery, Study } from '../types';
import { useStudies } from 'hooks';

type Props = QueryEditorProps<DataSource, MyQuery, MyDataSourceOptions>;

const MenuItems = (studies: Study[]) => {
  return (
    <Menu>
      {studies.map((c) => {
        return <Menu.Item key={c['0020000D']?.Value?.[0]} label={c['0020000D']?.Value?.[0] || ''} />;
      })}
    </Menu>
  );
};

export function QueryEditor({ query, onChange, onRunQuery, datasource }: Props) {
  const { studies, loading, error } = useStudies(datasource);

  const onQueryTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ ...query, queryText: event.target.value });
  };

  const onConstantChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ ...query, constant: parseFloat(event.target.value) });
    // executes the query
    onRunQuery();
  };

  const { queryText, constant } = query;

  if (loading) {
    return <LoadingPlaceholder text="Loading studies..." />;
  }

  if (error) {
    return (
      <Alert title="Error" severity="error">
        {error}
      </Alert>
    );
  }

  const options = studies.map((study) => {
    const label = study['0020000D']?.Value?.[0] || '';
    const value = label;
    return { label, value };
  });

  return (
    <Stack gap={0}>
      Studies:{studies.length}
      <InlineField label="Study">
        <Combobox options={options} onChange={console.log} />
      </InlineField>
      <InlineField label="Query Text" labelWidth={16} tooltip="Not used yet">
        <Input
          id="query-editor-query-text"
          onChange={onQueryTextChange}
          value={queryText || ''}
          required
          placeholder="Enter a query"
        />
      </InlineField>
    </Stack>
  );
}
