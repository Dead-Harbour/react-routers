import { defineConfig, loadEnv, UserConfig } from 'vite';
import { resolve } from 'node:path';
import { viteConfigAliases } from '@syren-dev-tech/confetti/config';
import react from '@vitejs/plugin-react';

const vite = ({ mode }: UserConfig) => {
    process.env = mode && {
        ...process.env,
        ...loadEnv(mode, process.cwd())
    } || process.env;

    const { DEV } = process.env;
    const USE_DEV = !!DEV;

    return defineConfig({
        build: {
            copyPublicDir: false,
            emptyOutDir: false,
            minify: !USE_DEV,
            lib: {
                entry: ['markdown', 'router'].map((exp) => resolve(`./lib/${exp}.ts`)),
                formats: ['es'],
                name: 'confects'
            },
            rolldownOptions: {
                external: [
                    'react',
                    'react-dom',
                    'react-router',
                    'react-router-dom'
                ],
                output: {
                    minify: {
                        compress: {
                            'dropConsole': !USE_DEV,
                            'dropDebugger': !USE_DEV
                        }
                    },
                    globals: {
                        react: 'React',
                        'react-router': 'ReactRouter',
                        'react-router-dom': 'ReactRouterDOM'
                    }
                }
            }
        },
        plugins: [react()],
        resolve: {
            alias: {
                ...viteConfigAliases()
            }
        },
        server: {
            port: 3000
        }
    });
};
export default vite;