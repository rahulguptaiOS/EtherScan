export default {
  expo: {
    name: 'EtherScan',
    slug: 'EtherScan',
    extra: {
      BASE_URL: process.env.BASE_URL, 
      API_KEY: process.env.API_KEY
    },
    plugins: [
      "expo-secure-store"
    ]
  },
};