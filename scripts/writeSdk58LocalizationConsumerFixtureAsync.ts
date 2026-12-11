import { writeFile } from 'node:fs/promises';
import path from 'node:path';

export async function writeSdk58LocalizationConsumerFixtureAsync(
  consumerRoot: string,
  candidatePath: string,
  platform: PlatformProjection,
  adminViewDependencies: Readonly<Record<string, string>>,
): Promise<void> {
  await Promise.all([
    writeConsumerPackageAsync(consumerRoot, candidatePath, platform, adminViewDependencies),
    writeConsumerConfigAsync(consumerRoot),
    writeConsumerSourceAsync(consumerRoot),
  ]);
}

export interface PlatformProjection {
  readonly localization: { readonly name: string; readonly version: string };
  readonly runtime: Readonly<Record<string, { readonly name: string; readonly version: string }>>;
  readonly expoRouter: { readonly name: string; readonly version: string };
  readonly metroRuntime: { readonly name: string; readonly version: string };
  readonly requiredPeers: readonly { readonly name: string; readonly version: string }[];
  readonly expoInstallExcludes: readonly string[];
  readonly tooling: {
    readonly typescript: { readonly name: string; readonly version: string };
  };
}

async function writeConsumerConfigAsync(consumerRoot: string): Promise<void> {
  await writeFile(
    path.join(consumerRoot, 'app.config.ts'),
    `export default {
  expo: {
    name: 'Expo Localization Acceptance',
    slug: 'expo-localization-acceptance',
    scheme: 'expo-localization-acceptance',
    experiments: { reactCompiler: true },
    android: { package: 'com.ankhorage.expolocalizationacceptance' },
    ios: { bundleIdentifier: 'com.ankhorage.expolocalizationacceptance' },
    plugins: [
      'expo-router',
    ],
  },
};
`,
    'utf8',
  );
  await writeFile(path.join(consumerRoot, 'ankh.config.json'), '{\n  "settings": {}\n}\n', 'utf8');
  await writeFile(
    path.join(consumerRoot, 'tsconfig.json'),
    `{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "paths": {
      "@/*": ["./src/*"],
      "@root/*": ["./*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "app.config.ts"]
}
`,
    'utf8',
  );
}

async function writeConsumerPackageAsync(
  consumerRoot: string,
  candidatePath: string,
  platform: PlatformProjection,
  adminViewDependencies: Readonly<Record<string, string>>,
): Promise<void> {
  const platformDependencies = Object.fromEntries(
    [
      ...Object.values(platform.runtime),
      platform.expoRouter,
      platform.metroRuntime,
      ...platform.requiredPeers,
    ].map((dependency) => [dependency.name, dependency.version]),
  );
  const packageJson = {
    name: 'expo-localization-sdk58-acceptance',
    version: '0.0.0',
    private: true,
    type: 'module',
    main: 'expo-router/entry',
    dependencies: {
      ...adminViewDependencies,
      ...platformDependencies,
      '@ankhorage/orchestrator': '0.4.6',
      '@ankhorage/orchestrator-module-expo-localization': `file:${candidatePath}`,
      '@ankhorage/runtime': '^5.10.3',
    },
    expo: { install: { exclude: platform.expoInstallExcludes } },
    devDependencies: {
      [platform.tooling.typescript.name]: platform.tooling.typescript.version,
    },
  };

  await writeFile(
    path.join(consumerRoot, 'package.json'),
    `${JSON.stringify(packageJson, null, 2)}\n`,
    'utf8',
  );
}

async function writeConsumerSourceAsync(consumerRoot: string): Promise<void> {
  await writeFile(
    path.join(consumerRoot, 'src/app/_layout.tsx'),
    `import ankhConfig from '@root/ankh.config.json';
import { Slot } from 'expo-router';

export default function RootLayout() {
  let output = <Slot />;
  void ankhConfig;

  return (
    output
  );
}
`,
    'utf8',
  );
  await writeFile(
    path.join(consumerRoot, 'src/app/index.tsx'),
    `import { expoLocalizationAdminViewContribution } from '@ankhorage/orchestrator-module-expo-localization/admin-view';
import { Text, View } from 'react-native';

export default function Index() {
  void expoLocalizationAdminViewContribution;
  return <View><Text>Localization acceptance</Text></View>;
}
`,
    'utf8',
  );
}
