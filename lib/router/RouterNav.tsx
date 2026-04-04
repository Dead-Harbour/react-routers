import './styles/router-nav.scss';
import { RouteList } from './RouteList';

export interface RouterNavProps {
    maxDepth?: number
}

export function RouterNav(
    {
        maxDepth
    }: Readonly<RouterNavProps>
) {
    return <div
        className='router-nav'
    >
        <RouteList
            maxDepth={maxDepth}
        />
    </div>;
}
