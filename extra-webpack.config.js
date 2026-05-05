const singleSpaAngularWebpack =
  require("single-spa-angular/lib/webpack").default;

module.exports = (config, options) => {
  const singleSpaWebpackConfig = singleSpaAngularWebpack(config, options);

  // EXTERNALIZAR single-spa para compartilhar o mesmo objeto entre MFEs
  singleSpaWebpackConfig.externals = {
    "single-spa": "single-spa",
  };

  // Garantir que o app saiba que ele está na porta 6002
  singleSpaWebpackConfig.output.publicPath = "http://localhost:6002/";

  // Formato de Módulo ESM
  singleSpaWebpackConfig.output.library = {
    type: "module",
  };

  singleSpaWebpackConfig.experiments = {
    ...singleSpaWebpackConfig.experiments,
    outputModule: true,
  };

  // CORS para acesso livre
  singleSpaWebpackConfig.devServer = {
    ...singleSpaWebpackConfig.devServer,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  };

  return singleSpaWebpackConfig;
};
