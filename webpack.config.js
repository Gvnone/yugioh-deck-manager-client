import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import path from "path";

const sassLoaderOptions = {
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: [
      "import",
      "global-builtin",
      "color-functions",
      "if-function",
    ],
  },
};

const config = {
  devtool: "source-map",
  mode: "development",
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve("src/html/index.html"),
    }),
    new MiniCssExtractPlugin(),
  ],
  module: {
    rules: [
      {
        test: /\.s?css$/i,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          {
            loader: "sass-loader",
            options: sassLoaderOptions,
          },
        ],
      },
      {
        test: /\.(png|svg|jpe?g|gif)$/i,
        type: "asset",
      },
      {
        test: /\.(woff2?|eot|ttf|otf)$/i,
        type: "asset",
      },
    ],
  },
  devServer: {
    static: { directory: path.resolve("dist") },
    hot: false,
    liveReload: true,
    open: true,
    port: 9000,
    client: {
      overlay: {
        errors: true,
        warnings: false,
      },
    },
  },
  output: {
    clean: true,
  },
};

export default config;
