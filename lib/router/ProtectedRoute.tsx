import { Loading } from '@syren-dev-tech/confects/decorations';
import { withAuthenticationRequired } from '@auth0/auth0-react';

export interface ProtectedRouteProps<T> {
    element: React.ComponentType<T>;
    [key: string]: unknown;
}

const RedirectingElement = () => <Loading />;

export function ProtectedRoute<T extends object>({ element, ...rest }: Readonly<ProtectedRouteProps<T>>) {
    const Element = withAuthenticationRequired(element, {
        onRedirecting: RedirectingElement
    });

    return <Element {...rest as T} />;
}