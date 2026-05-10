const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    // 1. Mód (development pre vývoj, production pre finálny build)
    mode: 'development',

    // 2. Vstupný bod aplikácie
    entry: './src/index.tsx',

    // 3. Výstup - kam sa uloží finálny súbor
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true, // Vyčistí 'dist' priečinok pred každým buildom
    },

    // 4. Nastavenie pre vývojový server
    devServer: {
        static: './dist', // Priečinok, z ktorého sa bude servovať
        open: true, // Automaticky otvorí prehliadač
        historyApiFallback: true,
    },

    // 5. Moduly a pravidlá pre spracovanie súborov
    module: {
        rules: [
            // Pravidlo pre TypeScript súbory (.ts)
            {
                test: /\.tsx?$/, // <-- povolí aj .tsx súbory
                use: 'ts-loader',
                exclude: /node_modules/,
            },
            // Pravidlo pre CSS súbory (.css)
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
        ],
    },

    // 6. Rozšírenia súborov, ktoré Webpack bude hľadať
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
    },

    // 7. Pluginy
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html', // Šablóna pre finálny HTML súbor
        }),
    ],

    // 8. Source mapy pre debugging
    devtool: 'inline-source-map',
};
