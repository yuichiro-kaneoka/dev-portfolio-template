// よく使うReactカスタムフックの例
import { useState } from 'react';

export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue(v => !v);
  return [value, toggle];
}

// ---
// ダミー経歴例
// 2022年: 複数プロジェクトでuseToggleを共通化し、状態管理の重複を削減
