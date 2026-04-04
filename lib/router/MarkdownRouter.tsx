import { CRouter } from './CRouter';
import { CRouterElement } from './CRouterElement';
import { HTML_DivProps } from '@syren-dev-tech/confects/types';
import { Navigate, Route, RouteProps } from 'react-router-dom';
import { createContext, useContext, useMemo, type ComponentType } from 'react';

interface IMarkdownRouterContext {
    router: CRouter
}

const MarkdownRouterContext = createContext<IMarkdownRouterContext>({
    router: {} as CRouter
});

const nestedRoutes = ([path, subroute]: [string, CRouter], RouteArg: ComponentType<RouteProps>) => {
    const nested = subroute.getRoutes();

    console.debug(subroute.getPath());

    if (nested.length === 0) {
        return <RouteArg
            key={path}
            path={subroute.getPath()}
            element={<CRouterElement router={subroute} />}
        />;
    }

    return <RouteArg
        key={path}
        path={subroute.getPath()}
        element={<CRouterElement router={subroute} />}
    >
        {nested.map((r) => nestedRoutes(r, Route))}

        {
            subroute.default &&
            <RouteArg
                path={subroute.getPath('/*')}
                element={<Navigate to={subroute.getPath() + subroute.default} />}
            />
        }
    </RouteArg>;
};

export interface MarkdownRouterProps extends HTML_DivProps {
    router: CRouter
}

export function MarkdownRouter(
    {
        router
    }: Readonly<MarkdownRouterProps>
) {
    const routerMemo = useMemo(() => router, [router]);

    const context = useMemo(() => {
        return {
            router: routerMemo
        };
    }, [routerMemo]);

    return <MarkdownRouterContext.Provider value={context}>
        {routerMemo.root().map((r) => nestedRoutes(r, Route))}
    </MarkdownRouterContext.Provider>;
}

export function useMarkdownRouter() {
    return useContext(MarkdownRouterContext).router;
}