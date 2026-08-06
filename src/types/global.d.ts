import { Googletag } from '@types/google-publisher-tag';

declare global {
    interface Window {
        googletag: Googletag; // You can use a more specific type if you have one
    }
}