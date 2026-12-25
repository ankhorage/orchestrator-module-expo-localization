import type {
  ExpoLocalizationComponentMetaRegistry,
  ExpoLocalizationManifestScreen,
  ExpoLocalizationMissingTranslation,
  ExpoLocalizationTranslatableField,
} from '../authoring';
import type { NormalizedExpoLocalizationModuleConfig } from '../config';
import type { ExpoLocalizationDictionaries } from '../resources';

export interface ExpoLocalizationAdminInvocation {
  readonly operation: string;
  readonly input?: unknown;
}

export interface ExpoLocalizationAdminAuthoringContext {
  readonly componentMeta: ExpoLocalizationComponentMetaRegistry;
  readonly screens: readonly ExpoLocalizationManifestScreen[];
}

export interface ExpoLocalizationManifestFieldMutation {
  readonly nodeId: string;
  readonly prop: string;
  readonly screenId: string;
  readonly value: string;
}

export interface ExpoLocalizationAdminHostContext {
  readonly projectRoot: string;
  readonly mutateManifestField: (mutation: ExpoLocalizationManifestFieldMutation) => Promise<void>;
  readonly readAuthoringContext: () => Promise<ExpoLocalizationAdminAuthoringContext>;
  readonly readConfig: () => Promise<unknown>;
  readonly reconfigureConfig: (config: unknown) => Promise<void>;
}

export interface ExpoLocalizationAdminSnapshot {
  readonly config: NormalizedExpoLocalizationModuleConfig;
  readonly dictionaries: ExpoLocalizationDictionaries;
  readonly fields: readonly ExpoLocalizationTranslatableField[];
  readonly missingTranslations: readonly ExpoLocalizationMissingTranslation[];
  readonly visibleFields: readonly ExpoLocalizationTranslatableField[];
}

export interface ExpoLocalizationAdminLoadOptions {
  readonly filter?: 'all' | 'incomplete' | 'missing-translations' | 'unlinked';
  readonly searchQuery?: string;
}

export interface ExpoLocalizationLinkTranslationInput {
  readonly key: string;
  readonly keyProp: string;
  readonly nodeId: string;
  readonly screenId: string;
  readonly value?: string;
}
