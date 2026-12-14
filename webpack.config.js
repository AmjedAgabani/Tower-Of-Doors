const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    devServer: {
        static: './dist',
        hot: true
    },
    devtool: 'inline-source-map',
    entry: {
        app: './src/index.js',
    },
    mode: 'development',

    output: {
        chunkFilename: '[name].bundle.js',
        clean: true,
        filename: '[name].bundle.js',
        path: path.resolve(__dirname, 'dist'),
        publicPath: '/',
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: 'Output Management',
        }),
    ]
};
