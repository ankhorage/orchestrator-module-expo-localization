import { Text, View } from '@ankhorage/zora';

import { DictionaryEditorCard } from './DictionaryEditorCard';
import { LocaleManagementCard } from './LocaleManagementCard';
import { MissingTranslationsCard } from './MissingTranslationsCard';
import { TranslatableFieldsCard } from './TranslatableFieldsCard';
import type { ExpoLocalizationAdminViewProps } from './types';
import { useLocalizationAdmin } from './useLocalizationAdmin';

export function ExpoLocalizationAdminView(props: ExpoLocalizationAdminViewProps) {
  const admin = useLocalizationAdmin(props);

  if (admin.loading && !admin.snapshot) {
    return <Text>Loading localization administration…</Text>;
  }
  if (!admin.snapshot) {
    return (
      <Text color="danger">{admin.message ?? 'Localization administration is unavailable.'}</Text>
    );
  }

  return (
    <View gap={12}>
      {admin.message ? <Text color="danger">{admin.message}</Text> : null}
      <LocaleManagementCard busy={admin.busy} run={admin.run} snapshot={admin.snapshot} />
      <DictionaryEditorCard
        busy={admin.busy}
        key={JSON.stringify({
          config: admin.snapshot.config,
          dictionaries: admin.snapshot.dictionaries,
        })}
        run={admin.run}
        snapshot={admin.snapshot}
      />
      <TranslatableFieldsCard
        busy={admin.busy}
        key={`${admin.options.searchQuery ?? ''}:${admin.options.filter ?? 'all'}`}
        options={admin.options}
        reload={admin.reload}
        run={admin.run}
        snapshot={admin.snapshot}
      />
      <MissingTranslationsCard snapshot={admin.snapshot} />
    </View>
  );
}
