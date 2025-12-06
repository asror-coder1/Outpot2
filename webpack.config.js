const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { watch } = require("fs");

module.exports = (env) => {
  console.log(env);

  return {
    mode: "production",
    entry: path.resolve(__dirname, "src", "app.js"),
    output: {
      path: path.resolve("build"),
      filename: "[name].[contenthash].bundle.js",
      clean: true,
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "./public/index.html",
      }),
    ],
    watch: true,
  };
};


