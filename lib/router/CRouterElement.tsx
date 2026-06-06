import { RouterNav } from './RouterNav';
import { CRouter } from './CRouter';
import { ContentRenderer, MarkdownRenderer } from '@dead-harbour/react-markdown';

interface CRouterElementProps {
    router: CRouter
}

export function CRouterElement(
    {
        router
    }: Readonly<CRouterElementProps>
) {
    console.debug(router);

    if (router.markdown) {
        console.debug('RENDER MARKDOWN', router.markdown);

        return <>
            {router.element?.()}

            <MarkdownRenderer
                href={router.markdown.href}
                features={router.markdown.features}
            />
        </>;
    }

    if (router.content) {
        console.debug('RENDER CONTENT', router.content);

        return <>
            {router.element?.()}

            <ContentRenderer
                href={router.content.href}
            />
        </>;
    }

    if (router.doRenderNav()) {
        console.debug('RENDER NAVIGATION', ...router.getRoutes());

        return <>
            <RouterNav
                maxDepth={1}
            />

            {router.element?.()}
        </>;
    }

    console.debug('RENDER DEFAULT');

    return router.element?.();
}