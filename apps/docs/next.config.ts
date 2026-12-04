import type {NextConfig} from 'next';
import input from './config/default.json';
import {JsonConfigManager,EnvConfigManager} from '@bigotte/core';
const provider=process.env.CONFIG_PROVIDER??input.infra.config.provider;
if(!['json','env'].includes(provider))throw Error('Unsupported config provider');
const c=(provider==='env'?new EnvConfigManager(input,process.env):new JsonConfigManager(input)).get();
const config:NextConfig={output:'export',trailingSlash:true,basePath:c.basePath,images:{unoptimized:true},experimental:{cpus:1,webpackBuildWorker:false},transpilePackages:['@bigotte/core','@bigotte/design-system']};
export default config;
