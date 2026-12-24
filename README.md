# React Routers

> A declarative routing solution built on top of `react-router` / `react-router-dom` with support for markdown content, Auth0 authentication, and hierarchical route structures.

**Dev Dependencies**

[![GitHub Logo](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dead-harbour/shipshape)
![GitHub package.json dev/peer/optional dependency version (branch)](https://img.shields.io/github/package-json/dependency-version/dead-harbour/react-routers/dev/%40dead-harbour%2Fshipshape/master)

[![GitHub Logo](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dead-harbour/react-editors)
![GitHub package.json dev/peer/optional dependency version (branch)](https://img.shields.io/github/package-json/dependency-version/dead-harbour/react-routers/peer/%40dead-harbour%2Freact-editors/master)

[![GitHub Logo](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dead-harbour/react-elements)
![GitHub package.json dev/peer/optional dependency version (branch)](https://img.shields.io/github/package-json/dependency-version/dead-harbour/react-routers/peer/%40dead-harbour%2Freact-elements/master)

[![GitHub Logo](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dead-harbour/react-markdown)
![GitHub package.json dev/peer/optional dependency version (branch)](https://img.shields.io/github/package-json/dependency-version/dead-harbour/react-routers/peer/%40dead-harbour%2Freact-markdown/master)

[![GitHub Logo](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dead-harbour/scss-rigging)
![GitHub package.json dev/peer/optional dependency version (branch)](https://img.shields.io/github/package-json/dependency-version/dead-harbour/react-routers/peer/%40dead-harbour%2Fscss-rigging/master)

---

## Installation

```bash
npm install @dead-harbour/react-routers
# or
yarn add @dead-harbour/react-routers
```

Don't forget to import the styles:

```ts
import '@dead-harbour/react-routers/style.css';
```

## Core Concepts

### CRouter

The `CRouter` class is used to define a hierarchical route structure. It takes a configuration object that defines the route's path, sub-routes, and content.

### MarkdownRouter

The `MarkdownRouter` component renders a router's content. It handles rendering markdown files, static content, or custom components, along with automatic navigation generation.

### AuthWrapper

The `AuthWrapper` component integrates Auth0 authentication into your application, providing authentication context to all child components.

---

## Examples

### Basic Setup with MarkdownRouter

Define your route structure using `CRouter`:

```tsx
import { CRouter, MarkdownRouter } from '@dead-harbour/react-routers';
import { BrowserRouter } from 'react-router-dom';

const router = new CRouter({
  path: '/',
  routes: [
    {
      path: '/docs',
      routes: [
        {
          path: '/guide',
          markdown: {
            href: '/markdown/guide.md'
          }
        },
        {
          path: '/api',
          markdown: {
            href: '/markdown/api.md'
          }
        }
      ]
    },
    {
      path: '/about',
      markdown: {
        href: '/markdown/about.md'
      }
    }
  ]
});

export default function App() {
  return (
    <BrowserRouter>
      <MarkdownRouter router={router} />
    </BrowserRouter>
  );
}
```

### With Navigation

Display a navigation menu for your routes:

```tsx
import { CRouter, MarkdownRouter, RouterNav } from '@dead-harbour/react-routers';
import { BrowserRouter } from 'react-router-dom';

const router = new CRouter({
  path: '/',
  routes: [
    {
      path: '/home',
      markdown: {
        href: '/markdown/home.md'
      }
    },
    {
      path: '/features',
      markdown: {
        href: '/markdown/features.md'
      }
    }
  ]
});

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <nav>
          <RouterNav maxDepth={2} />
        </nav>
        <main>
          <MarkdownRouter router={router} />
        </main>
      </div>
    </BrowserRouter>
  );
}
```

### With Auth0 Authentication

Secure your application with Auth0:

```tsx
import { CRouter, MarkdownRouter, AuthWrapper, ProtectedRoute } from '@dead-harbour/react-routers';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const router = new CRouter({
  path: '/',
  routes: [
    {
      path: '/public',
      markdown: {
        href: '/markdown/public.md'
      }
    }
  ]
});

const protectedRouter = new CRouter({
  path: '/dashboard',
  markdown: {
    href: '/markdown/dashboard.md'
  }
});

export default function App() {
  return (
    <AuthWrapper
      domain={process.env.REACT_APP_AUTH0_DOMAIN!}
      clientId={process.env.REACT_APP_AUTH0_CLIENT_ID!}
    >
      <BrowserRouter>
        <MarkdownRouter router={router} />
        <Routes>
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute
                element={() => <MarkdownRouter router={protectedRouter} />}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthWrapper>
  );
}
```

### Nested Routes with Default Navigation

Create multi-level route hierarchies with automatic navigation:

```tsx
const router = new CRouter({
  path: '/',
  default: '/docs/guide',
  routes: [
    {
      path: '/docs',
      default: '/guide',
      routes: [
        {
          path: '/guide',
          markdown: {
            href: '/markdown/guide.md'
          }
        },
        {
          path: '/advanced',
          routes: [
            {
              path: '/routing',
              markdown: {
                href: '/markdown/advanced-routing.md'
              }
            },
            {
              path: '/auth',
              markdown: {
                href: '/markdown/advanced-auth.md'
              }
            }
          ]
        }
      ]
    },
    {
      path: '/about',
      markdown: {
        href: '/markdown/about.md'
      }
    }
  ]
});
```

### Custom Elements with Routes

Add custom React components to your routes:

```tsx
import { CRouter } from '@dead-harbour/react-routers';

const router = new CRouter({
  path: '/',
  routes: [
    {
      path: '/home',
      markdown: {
        href: '/markdown/home.md'
      }
    }
  ]
});

// Set a custom element for a specific route
router.setPathElement('/', () => (
  <div>
    <h1>Welcome to My App</h1>
  </div>
));

router.setPathElement('/home', () => (
  <div>
    <h2>Home Page Custom Header</h2>
  </div>
));
```

### Disabling Navigation for Specific Routes

Use the `noNav` flag to hide navigation for certain routes:

```tsx
const router = new CRouter({
  path: '/',
  routes: [
    {
      path: '/admin',
      noNav: true,  // No navigation will be rendered
      markdown: {
        href: '/markdown/admin.md'
      }
    },
    {
      path: '/docs',
      markdown: {
        href: '/markdown/docs.md'
      }
    }
  ]
});
```

### Using Static Content Instead of Markdown

Render static content files alongside markdown:

```tsx
const router = new CRouter({
  path: '/',
  routes: [
    {
      path: '/blog',
      content: {
        href: '/content/blog-index.html'
      }
    },
    {
      path: '/changelog',
      content: {
        href: '/content/changelog.html'
      }
    }
  ]
});
```

### Full Application Example

A complete example combining all features:

```tsx
import { CRouter, MarkdownRouter, RouterNav, AuthWrapper } from '@dead-harbour/react-routers';
import { BrowserRouter } from 'react-router-dom';
import '@dead-harbour/react-routers/style.css';

const mainRouter = new CRouter({
  path: '/',
  default: '/home',
  routes: [
    {
      path: '/home',
      markdown: {
        href: '/markdown/home.md'
      }
    },
    {
      path: '/docs',
      default: '/guide',
      routes: [
        {
          path: '/guide',
          markdown: {
            href: '/markdown/guide.md'
          }
        },
        {
          path: '/examples',
          markdown: {
            href: '/markdown/examples.md'
          }
        }
      ]
    },
    {
      path: '/blog',
      markdown: {
        href: '/markdown/blog.md'
      }
    }
  ]
});

export default function App() {
  return (
    <AuthWrapper
      domain={process.env.REACT_APP_AUTH0_DOMAIN!}
      clientId={process.env.REACT_APP_AUTH0_CLIENT_ID!}
    >
      <BrowserRouter>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <aside style={{ width: '250px', borderRight: '1px solid #ccc', padding: '1rem' }}>
            <RouterNav maxDepth={2} />
          </aside>
          <main style={{ flex: 1, padding: '2rem' }}>
            <MarkdownRouter router={mainRouter} />
          </main>
        </div>
      </BrowserRouter>
    </AuthWrapper>
  );
}
```

---

## API Reference

### CRouter

```ts
interface IRouter {
  path: string;                                    // Route path
  routes?: IRouter[];                             // Nested routes
  default?: string;                               // Default route when multiple options exist
  noNav?: boolean;                                // Hide navigation for this route
  markdown?: { href: string; features?: ... };   // Markdown content configuration
  content?: { href: string };                     // Static content configuration
}

class CRouter {
  constructor(router: IRouter, parent?: CRouter);
  
  getPath(...paths: string[]): string;                           // Get full path
  getRoutes(): [string, CRouter][];                             // Get route pairs
  setElement(element: () => JSX.Element): CRouter;              // Set custom element
  setPathElement(path: string, element: () => JSX.Element);    // Set element for path
  root(): [string, CRouter][];                                  // Get root routes
  doRenderNav(): boolean;                                        // Check if nav should render
}
```

### Component Props

#### MarkdownRouter

```tsx
interface MarkdownRouterProps extends HtmlElementProps<'div'> {
  router: CRouter;
  children?: React.ReactNode;  // Optional children instead of auto-rendering routes
}
```

#### RouterNav

```tsx
interface RouterNavProps {
  maxDepth?: number;  // Maximum nesting depth to display
}
```

#### AuthWrapper

```tsx
interface AuthWrapperProps extends HtmlElementProps<'div'> {
  domain: string;                           // Auth0 domain
  clientId: string;                         // Auth0 client ID
  auth?: AuthorizationParams;               // Additional Auth0 config
  children?: React.ReactNode;
}
```

#### ProtectedRoute

```tsx
interface ProtectedRouteProps<T> {
  element: React.ComponentType<T>;  // Component to protect
  [key: string]: unknown;           // Props to pass to component
}
```

---

## Styling

The package includes default styles via `@dead-harbour/react-routers/style.css`. Key CSS classes:

- `.router-nav` - Navigation container
- `.router-nav-list` - List of routes
- `.router-nav-item` - Individual route item
- `.router-nav-link` - Route link wrapper

You can override these styles in your own stylesheets.

---


