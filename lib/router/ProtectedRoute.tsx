import { Loading } from '@dead-harbour/react-elements/decorations';
import { withAuthenticationRequired } from '@auth0/auth0-react';

export interface ProtectedRouteProps<T> {
    element: React.ComponentType<T>;
    [key: string]: unknown;
}

const RedirectingElement = () => <Loading />;

const AuthenticatedComponent = withAuthenticationRequired(
    ({ element: Component, ...rest }: ProtectedRouteProps<unknown>) => <Component {...rest} />,
    {
        onRedirecting: RedirectingElement
    }
);

export function ProtectedRoute<T extends object>(props: Readonly<ProtectedRouteProps<T>>) {
    return <AuthenticatedComponent {...props as ProtectedRouteProps<unknown>} />;
}