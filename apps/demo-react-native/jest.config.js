// 画面の部品を Node で描いて、操作と読み上げを確かめる（App.tsx は expo-font を使うので対象にしない）
module.exports = {
  preset: "@react-native/jest-preset",
  // デモの画面を丸ごと描くので、最初のテストは React Native の読み込みと変換を待つ。
  // CI でほかのパッケージのテストと同時に動くと 5 秒（既定）を超えることがあるため、長めにする（手元では 1 テスト 1 秒未満）
  testTimeout: 30_000,
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
    // @dotwear/react-native のフォントの require。Metro ではアセットの番号になる
    "\\.(ttf|otf)$": "<rootDir>/test/asset-stub.cjs",
  },
  transformIgnorePatterns: ["node_modules/(?!(\\.pnpm/[^/]+/node_modules/)?(@react-native|react-native|react-native-safe-area-context)/)"],
};
