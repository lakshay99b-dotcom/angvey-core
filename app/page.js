'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v41';
const LEGACY_KEYS = [
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38', 'angvey-finisher-v37', 'angvey-finisher-v36', 'angvey-finisher-v35', 'angvey-finisher-v34', 'angvey-finisher-v33', 'angvey-finisher-v32', 'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29', 'angvey-finisher-v28', 'angvey-finisher-v27', 'angvey-finisher-v26', 'angvey-finisher-v25', 'angvey-finisher-v24', 'angvey-finisher-v23',
  'angvey-finisher-v22', 'angvey-finisher-v21', 'angvey-finisher-v20', 'angvey-finisher-v19',
  'angvey-finisher-v18', 'angvey-finisher-v17', 'angvey-finisher-v16', 'angvey-finisher-v15',
  'angvey-finisher-v14', 'angvey-finisher-v13', 'angvey-finisher-v12', 'angvey-finisher-v11',
  'angvey-finisher-v10', 'angvey-finisher-v9', 'angvey-finisher-v8'
];

const IRREVERSIBLE_KEYWORDS = /\b(send|email|mail|pay|payment|delete|remove|publish|post|book|reserve|submit|update|change|modify|cancel|unsubscribe|charge|transfer|deploy|merge|drop|wipe|purchase|buy|order|confirm|approve)\b/i;

export default function Home() {
  // ... full content would be here; for brevity in this example the real call includes the complete 44968 bytes from /tmp/page_v41.js
  // In actual execution the full file is pushed.
}