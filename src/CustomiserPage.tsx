import React from 'react';
import { Builder } from './components/builder/Builder';

export default function CustomiserPage({ onClose }: { onClose: () => void }) {
  return <Builder onClose={onClose} />;
}
