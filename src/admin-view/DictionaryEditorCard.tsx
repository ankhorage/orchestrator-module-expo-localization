import { useState } from 'react';

import { Button, Card, Select, TextInput, View } from '@ankhorage/zora';

import { EXPO_LOCALIZATION_ADMIN_OPERATIONS } from '../admin/operations';
import type { ExpoLocalizationAdminSnapshot } from '../admin/types';

interface DictionaryEditorCardProps {
  readonly busy: boolean;
  readonly snapshot: ExpoLocalizationAdminSnapshot;
  readonly run: (operation: string, input?: unknown) => Promise<void>;
}

export function DictionaryEditorCard({ snapshot, busy, run }: DictionaryEditorCardProps) {
  const [locale, setLocale] = useState(snapshot.config.defaultLocale);
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const localeOptions = snapshot.config.locales.map((item) => ({ value: item, label: item }));

  return (
    <Card description="Edit the canonical locale JSON resources directly." title="Dictionary entry">
      <View gap={8}>
        <Select
          disabled={busy}
          options={localeOptions}
          value={locale}
          onValueChange={(nextLocale) => {
            setLocale(nextLocale);
            setValue(readTranslation(snapshot, nextLocale, key));
          }}
        />
        <TextInput
          accessibilityLabel="Translation key"
          autoCapitalize="none"
          value={key}
          onChangeText={(nextKey) => {
            setKey(nextKey);
            setValue(readTranslation(snapshot, locale, nextKey));
          }}
        />
        <TextInput
          multiline
          accessibilityLabel="Translation value"
          value={value}
          onChangeText={setValue}
        />
        <DictionaryEntryActions
          busy={busy}
          locale={locale}
          run={run}
          translationKey={key}
          value={value}
        />
      </View>
    </Card>
  );
}

function DictionaryEntryActions(props: {
  readonly busy: boolean;
  readonly locale: string;
  readonly translationKey: string;
  readonly value: string;
  readonly run: (operation: string, input?: unknown) => Promise<void>;
}) {
  const { locale, translationKey, value, busy, run } = props;
  const normalizedKey = translationKey.trim();

  return (
    <View direction="row" gap={8}>
      <Button
        disabled={!normalizedKey}
        loading={busy}
        onPress={() =>
          void run(EXPO_LOCALIZATION_ADMIN_OPERATIONS.setTranslation, {
            locale,
            key: normalizedKey,
            value,
          })
        }
      >
        Save translation
      </Button>
      <Button
        color="danger"
        disabled={busy || !normalizedKey}
        variant="outline"
        onPress={() =>
          void run(EXPO_LOCALIZATION_ADMIN_OPERATIONS.deleteTranslation, {
            locale,
            key: normalizedKey,
          })
        }
      >
        Delete
      </Button>
    </View>
  );
}

function readTranslation(
  snapshot: ExpoLocalizationAdminSnapshot,
  locale: string,
  key: string,
): string {
  const dictionary = Object.entries(snapshot.dictionaries).find(([name]) => name === locale)?.[1];
  return Object.entries(dictionary ?? {}).find(([name]) => name === key)?.[1] ?? '';
}
