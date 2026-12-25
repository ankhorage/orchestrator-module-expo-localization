import { useState } from 'react';

import { Button, Card, Select, type SelectOption, Text, TextInput, View } from '@ankhorage/zora';

import type {
  ExpoLocalizationAdminLoadOptions,
  ExpoLocalizationAdminSnapshot,
} from '../admin/types';

import { TranslatableFieldRow } from './TranslatableFieldRow';

type Filter = NonNullable<ExpoLocalizationAdminLoadOptions['filter']>;

const FILTER_OPTIONS: readonly SelectOption<Filter>[] = [
  { label: 'All fields', value: 'all' },
  { label: 'Unlinked', value: 'unlinked' },
  { label: 'Missing translations', value: 'missing-translations' },
  { label: 'Incomplete', value: 'incomplete' },
];

interface TranslatableFieldsCardProps {
  readonly busy: boolean;
  readonly options: ExpoLocalizationAdminLoadOptions;
  readonly snapshot: ExpoLocalizationAdminSnapshot;
  readonly reload: (options: ExpoLocalizationAdminLoadOptions) => Promise<void>;
  readonly run: (operation: string, input?: unknown) => Promise<void>;
}

export function TranslatableFieldsCard(props: TranslatableFieldsCardProps) {
  const [searchQuery, setSearchQuery] = useState(props.options.searchQuery ?? '');
  const [filter, setFilter] = useState<Filter>(props.options.filter ?? 'all');

  return (
    <Card
      description="Discover and link fields from component metadata."
      title="Translatable fields"
    >
      <View gap={10}>
        <View align="center" direction="row" gap={8}>
          <TextInput
            accessibilityLabel="Search translatable fields"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <Select options={FILTER_OPTIONS} value={filter} onValueChange={setFilter} />
          <Button
            disabled={props.busy}
            variant="outline"
            onPress={() => void props.reload({ searchQuery, filter })}
          >
            Apply
          </Button>
        </View>
        {props.snapshot.visibleFields.length === 0 ? (
          <Text color="neutral" emphasis="muted">
            No matching translatable fields.
          </Text>
        ) : (
          props.snapshot.visibleFields.map((field) => (
            <TranslatableFieldRow
              busy={props.busy}
              field={field}
              key={`${field.screenId}:${field.nodeId}:${field.keyProp}:${field.currentKey}:${field.defaultText}`}
              missingLocales={
                props.snapshot.missingTranslations.find((item) => item.key === field.currentKey)
                  ?.missingLocales ?? []
              }
              run={props.run}
            />
          ))
        )}
      </View>
    </Card>
  );
}
