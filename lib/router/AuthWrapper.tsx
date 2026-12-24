import { Auth0Provider, AuthorizationParams } from '@auth0/auth0-react';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';

import * as ReactRouterDOM from 'react-router-dom';

const SCOPES = 'openid profile email';

export interface AuthWrapperProps extends HtmlElementProps<'div'> {

    auth?: AuthorizationParams
    clientId: string
    domain: string
}

export function AuthWrapper(
    {
        auth,
        children,
        clientId,
        domain,
        ...props
    }: Readonly<AuthWrapperProps>
) {
    const navigate = ReactRouterDOM.useNavigate();

    if (!(domain && clientId)) {
        return <div>
            MISSING AUTH SETTINGS
        </div>;
    }

    return (
        <Auth0Provider
            onRedirectCallback={(appState) => navigate(appState?.returnTo || globalThis.location.pathname)}
            authorizationParams={
                {
                    redirect_uri: globalThis.location.origin,
                    scope: SCOPES,
                    ...auth
                }
            }
            domain={domain}
            clientId={clientId}
            {...props}
        >
            {children}
        </Auth0Provider>
    );
}