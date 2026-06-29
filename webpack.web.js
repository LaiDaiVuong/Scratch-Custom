const path = require('path');
const fsExtra = require('fs-extra');

const HtmlWebpackPlugin = require('html-webpack-plugin');

const CopyWebpackPlugin = require('copy-webpack-plugin');

const makeConfig = require('./webpack.makeConfig.js');

const getModulePath = moduleName => path.resolve(__dirname, 'node_modules', moduleName);

const generateIndexFile = template => {
    let html = template;

    html = html.replace(
        '</head>', '<script>require("source-map-support/source-map-support.js").install()</script></head>'
    );

    const filePath = path.resolve(__dirname, 'dist', '.renderer-index-template.html');
    fsExtra.outputFileSync(filePath, html);
    const relativePath = path.relative(__dirname, filePath).replace(/\\/g, '/');
    return `!!html-loader?minimize=false&attributes=false!./${relativePath}`;
};

const template = fsExtra.readFileSync('src/renderer/index.html', {encoding: 'utf8'});

module.exports = makeConfig(
    {
        target: 'web',
        entry: {
            renderer: './src/renderer/index.js'
        },
        context: path.resolve(__dirname),
        externals: [
            'source-map-support',
            'webpack'
        ],
        resolve: {
            alias: {
                'electron': path.resolve(__dirname, 'src/renderer/mock-electron.js'),
                'fs': path.resolve(__dirname, 'src/renderer/mock-fs.js'),
                'path': path.resolve(__dirname, 'src/renderer/mock-path.js')
            },
            fallback: {
                'child_process': false,
                'os': false,
                'util': false
            }
        },
        output: {
            filename: '[name].js',
            assetModuleFilename: 'static/assets/[name].[hash][ext]',
            chunkFilename: '[name].bundle.js',
            libraryTarget: 'umd',
            path: path.resolve(__dirname, 'dist/web')
        },
        module: {
            rules: [
                {
                    test: /\.node$/,
                    use: 'node-loader'
                },
                {
                    test: /\.(html)$/,
                    use: {loader: 'html-loader'}
                }
            ]
        }
    },
    {
        name: 'web',
        useReact: true,
        disableDefaultRulesForExtensions: ['js', 'jsx', 'css', 'svg', 'png', 'wav', 'gif', 'jpg', 'ttf'],
        babelPaths: [
            path.resolve(__dirname, 'src', 'renderer'),
            /node_modules[\\/]+@scratch[\\/]+[^\\/]+[\\/]+src/,
            /node_modules[\\/]+pify/,
            /node_modules[\\/]+@vernier[\\/]+godirect/
        ],
        plugins: [
            new HtmlWebpackPlugin({
                filename: 'index.html',
                template: generateIndexFile(template),
                minify: false
            }),
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: path.join(getModulePath('@scratch/scratch-gui'), 'dist', 'static'),
                        to: 'static'
                    },
                    {
                        from: path.join(getModulePath('@imgly/background-removal-data'), 'dist'),
                        to: 'static/models'
                    },
                    {
                        from: 'extension-worker.{js,js.map}',
                        context: path.join(getModulePath('@scratch/scratch-gui'), 'dist')
                    },
                    {
                        from: path.join(getModulePath('@scratch/scratch-gui'), 'dist', 'libraries'),
                        to: 'static/libraries',
                        flatten: true
                    },
                    {
                        // We need to copy the chunks for translating tutorial images for
                        // the tutorial translations to work.
                        from: path.join(getModulePath('@scratch/scratch-gui'), 'dist', 'chunks'),
                        to: 'chunks'
                    },
                    {
                        from: path.resolve(__dirname, 'static', 'fetched'),
                        to: 'static/fetched',
                        noErrorOnMissing: true
                    }
                ]
            })
        ]
    }
);
