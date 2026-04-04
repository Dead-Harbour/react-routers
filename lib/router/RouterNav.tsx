import './styles/router-nav.scss';
import { RouteList } from './RouteList';
import { useRouter } from './MarkdownRouter';
import type { CRouter } from './CRouter';

export interface RouterNavProps {
    router?: CRouter
    maxDepth?: number
}

export function RouterNav(
    {
        router,
        maxDepth
    }: Readonly<RouterNavProps>
) {
    return <div
        className='router-nav'
    >
        <RouteList
            router={router || useRouter()}
            maxDepth={maxDepth}
        />
    </div>;
}
