import { getClassName } from '@syren-dev-tech/concauses/props';
import { IRouteProps, Route } from './Route';
import { MarkdownRouter, useMarkdownRouter } from './MarkdownRouter';

export function RouteList(
    {
        maxDepth,
        __depth = 0
    }: Readonly<IRouteProps>
) {
    const router = useMarkdownRouter();

    const routes = router.getRoutes();

    if (!routes.length || __depth === maxDepth)
        return null;

    return <ul
        className={getClassName('router-nav-list', !!__depth && 'f-content')}
    >
        {
            routes.map(([path, route]) => {
                return <li
                    key={path}
                    className='router-nav-item'
                >
                    <MarkdownRouter router={route}>
                        <Route
                            maxDepth={maxDepth}
                            __depth={__depth}
                        />
                    </MarkdownRouter>
                </li>;
            })
        }
    </ul>;
}