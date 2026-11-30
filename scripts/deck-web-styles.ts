import assert from 'node:assert/strict';
import styles from '../content/deck-web-styles.json';

/** Reviewed, source-bound display fixes for the deployment; archival HTML is untouched. */
export function applyDeckWebStyles(html:string,file:string,sourceSha256:string){
 const entries=styles.filter(entry=>entry.file===file);
 if(!entries.length)return html;
 assert.equal(entries.length,1,'Duplicate deck web style registration: '+file);
 const entry=entries[0];
 assert.equal(sourceSha256,entry.sourceSha256,'Deck source changed; review its web layout again: '+file);
 assert(entry.stylesheet.startsWith('/decks/')&&!entry.stylesheet.includes('..')&&entry.stylesheet.endsWith('.css'),'Invalid deck stylesheet');
 assert(html.includes('</head>')&&!html.includes('id="achmage-web-layout"'),'Unexpected deck layout input: '+file);
 return html.replace('</head>','<link id="achmage-web-layout" rel="stylesheet" href="'+entry.stylesheet+'">\n</head>');
}
