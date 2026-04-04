import { useMarkdownRouter } from '../router';
import { RouteList } from './RouteList';

export interface IRouteProps {
    maxDepth?: number
    __depth?: number
}

export function Route(
    {
        maxDepth,
        __depth = 0
    }: Readonly<IRouteProps>
) {
    const router = useMarkdownRouter();

    if (__depth === maxDepth)
        return null;

    if (!router.path) {
        return <RouteList
            maxDepth={maxDepth}
            __depth={__depth + 1}
        />;
    }

    return <div
        className='router-nav-link'
    >
        <a
            href={router.getPath()}
        >
            {router.path.slice(1).split(/[-_]/g)
                .map((s) => s[0]?.toUpperCase() + s.slice(1))
                .join(' ')}
        </a>

        <RouteList
            maxDepth={maxDepth}
            __depth={__depth + 1}
        />
    </div>;
}
