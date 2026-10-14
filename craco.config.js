const CracoLessPlugin = require('craco-less');

module.exports = {
    plugins: [
        {
            plugin: CracoLessPlugin,
            options: {
                lessLoaderOptions: {
                    lessOptions: {
                        modifyVars: { '@primary-color': '#08979c' },
                        javascriptEnabled: true,
                    },
                },
            },
        },
    ],
    devServer: (devServerConfig) => ({
        ...devServerConfig,
        client: {
            ...devServerConfig.client,
            overlay: {
                errors: true,
                warnings: false,
                // "ResizeObserver loop" errors are harmless browser notifications (ignored in production),
                // so we don't show them in the development overlay
                runtimeErrors: (error) => !(error && error.message && error.message.includes("ResizeObserver loop")),
            },
        },
    }),
};