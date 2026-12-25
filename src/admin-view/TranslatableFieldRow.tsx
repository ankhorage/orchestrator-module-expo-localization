import { useState } from 'react';

import { Button, Text, TextInput, View } from '@ankhorage/zora';

import { EXPO_LOCALIZATION_ADMIN_OPERATIONS } from '../admin/operations';
import type { ExpoLocalizationTranslatableField } from '../authoring';
import { createExpoLocalizationKeyFromText } from '../authoring';

interface TranslatableFieldRowProps {
  readonly busy: boolean;
  readonly field: ExpoLocalizationTranslatableField;
  readonly missingLocales: readonly string[];
  readonly run: (operation: string, input?: unknown) => Promise<void>;
}

export function TranslatableFieldRow({
  field,
  missingLocales,
  busy,
  run,
}: TranslatableFieldRowProps) {
  const [key, setKey] = useState(
    field.currentKey || createExpoLocalizationKeyFromText(field.defaultText),
  );

  return (
    <View gap={6}>
      <Text weight="semiBold">{field.path}</Text>
      <Text color="neutral" emphasis="muted" variant="caption">
        {field.defaultText || 'No default text'}
      </Text>
      {missingLocales.length > 0 ? (
        <Text color="danger" variant="caption">
          Missing: {missingLocales.join(', ')}
        </Text>
      ) : null}
      <View align="center" direction="row" gap={8}>
        <TextInput
          accessibilityLabel={`Translation key for ${field.path}`}
          autoCapitalize="none"
          value={key}
          onChangeText={setKey}
        />
        <Button
          disabled={busy || !key.trim()}
          variant={field.currentKey ? 'outline' : 'solid'}
          onPress={() =>
            void run(EXPO_LOCALIZATION_ADMIN_OPERATIONS.linkTranslationKey, {
              screenId: field.screenId,
              nodeId: field.nodeId,
              keyProp: field.keyProp,
              key: key.trim(),
            })
          }
        >
          {field.currentKey ? 'Relink' : 'Link'}
        </Button>
      </View>
    </View>
  );
}
