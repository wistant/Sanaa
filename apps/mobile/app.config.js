const appJson = require('./app.json')
const brand = require('./design/brand.json')

export default {
  expo: {
    ...appJson.expo,
    name: brand.name,
    slug: brand.slug,
    scheme: brand.scheme,
    ios: { ...appJson.expo.ios, bundleIdentifier: brand.bundleId },
    android: { ...appJson.expo.android, package: brand.bundleId },
    extra: {
      ...(appJson.expo?.extra || {}),
      posthogProjectToken: process.env.POSTHOG_PROJECT_TOKEN,
      posthogHost: process.env.POSTHOG_HOST,
    },
  },
}
