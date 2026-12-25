import { useState } from 'react';

import { Button, Card, Text, TextInput, View } from '@ankhorage/zora';

import { EXPO_LOCALIZATION_ADMIN_OPERATIONS } from '../admin/operations';
import type { ExpoLocalizationAdminSnapshot } from '../admin/types';

interface LocaleManagementCardProps {
  readonly busy: boolean;
  readonly snapshot: ExpoLocalizationAdminSnapshot;
  readonly run: (operation: string, input?: unknown) => Promise<void>;
}

export function LocaleManagementCard({ snapshot, busy, run }: LocaleManagementCardProps) {
  const [newLocale, setNewLocale] = useState('');
  const { config } = snapshot;

  return (
    <Card description="Configure supported locales and the default locale." title="Locales">
      <View gap={8}>
        {config.locales.map((locale) => (
          <LocaleRow
            busy={busy}
            canRemove={config.locales.length > 1}
            defaultLocale={config.defaultLocale}
            key={locale}
            locale={locale}
            run={run}
          />
        ))}
        <View align="center" direction="row" gap={8}>
          <TextInput
            accessibilityLabel="New locale"
            autoCapitalize="none"
            value={newLocale}
            onChangeText={setNewLocale}
          />
          <Button
            disabled={!newLocale.trim()}
            loading={busy}
            onPress={() => {
              const locale = newLocale.trim();
              setNewLocale('');
              void run(EXPO_LOCALIZATION_ADMIN_OPERATIONS.addLocale, { locale });
            }}
          >
            Add locale
          </Button>
        </View>
      </View>
    </Card>
  );
}

function LocaleRow(props: {
  readonly busy: boolean;
  readonly canRemove: boolean;
  readonly defaultLocale: string;
  readonly locale: string;
  readonly run: (operation: string, input?: unknown) => Promise<void>;
}) {
  const { locale, defaultLocale, canRemove, busy, run } = props;
  const isDefault = locale === defaultLocale;

  return (
    <View align="center" direction="row" gap={8} justify="space-between">
      <Text>{isDefault ? `${locale} (default)` : locale}</Text>
      <View direction="row" gap={8}>
        {!isDefault ? (
          <Button
            disabled={busy}
            variant="outline"
            onPress={() =>
              void run(EXPO_LOCALIZATION_ADMIN_OPERATIONS.setDefaultLocale, { locale })
            }
          >
            Make default
          </Button>
        ) : null}
        <Button
          color="danger"
          disabled={busy || !canRemove}
          variant="outline"
          onPress={() => void run(EXPO_LOCALIZATION_ADMIN_OPERATIONS.removeLocale, { locale })}
        >
          Remove
        </Button>
      </View>
    </View>
  );
}
