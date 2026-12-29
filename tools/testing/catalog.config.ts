import base from '../../playwright.config.js';
import {defineConfig} from '@playwright/test';
const retries=Number(process.env.KRDS_CATALOG_RETRIES??0);
const workers=Number(process.env.KRDS_CATALOG_WORKERS??1);
export default defineConfig({...base,retries,workers,fullyParallel:workers>1,testDir:import.meta.dirname,testMatch:'catalog.spec.ts'});
