import { useState } from 'react';
import type { ImageContract, WrittenAlt } from '@unofficial-krds/contracts';
import { part } from '../../catalog-utils.js';
export type ImageProps = ImageContract;
export function Image<const Alt extends string>({ src, alt, width, height, srcset, sizes, loading = 'lazy', decorative = false, caption, descriptionId }: ImageProps & WrittenAlt<Alt>) { const [state, setState] = useState(''); const sourceKey = `${src}\n${srcset ?? ''}`; const [stateKey, setStateKey] = useState(sourceKey); if (stateKey !== sourceKey) { setStateKey(sourceKey); setState(''); } if (!decorative && !alt?.trim())
    throw new TypeError('Meaningful images require an alternative'); if (decorative && alt)
    throw new TypeError('Decorative images require empty alt.'); return <figure {...part('image', 'figure')}><img {...part('image', 'root', state)} src={src} alt={alt ?? ''} width={width} height={height} srcSet={srcset} sizes={sizes} loading={loading} aria-describedby={descriptionId} onLoad={() => setState('loaded')} onError={() => setState('error')}/>{caption && <figcaption {...part('image', 'caption')}>{caption}</figcaption>}{state === 'error' && <span {...part('image', 'description')}>이미지를 불러올 수 없습니다.</span>}</figure>; }
