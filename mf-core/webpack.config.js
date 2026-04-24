const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");
const path = require("path");

module.exports = (env, argv) => ({
  entry: "./src/index.ts",
  mode: argv.mode || "development",

  devServer: {
    port: 3000,
    historyApiFallback: true,
    headers: { "Access-Control-Allow-Origin": "*" },
    hot: true,
  },

  output: {
    publicPath: "http://localhost:3000/",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },

  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"],
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@fintech/ui-core": path.resolve(__dirname, "../packages/ui-core/src"),
    },
  },

  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [{ loader: "ts-loader", options: { transpileOnly: true } }],
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader", "postcss-loader"],
      },
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "mfCore",
      remotes: {
        mfProveedor: "mfProveedor@http://localhost:3001/remoteEntry.js",
        mfFactor: "mfFactor@http://localhost:3002/remoteEntry.js",
        mfPagador: "mfPagador@http://localhost:3003/remoteEntry.js",
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.3.1" },
        "react-dom": { singleton: true, requiredVersion: "^18.3.1" },
        "react-router-dom": { singleton: true, requiredVersion: "^6.30.1" },
        "@tanstack/react-query": { singleton: true, requiredVersion: "^5.83.0" },
        sonner: { singleton: true },
        "lucide-react": { singleton: false },
      },
    }),
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
  ],
});
