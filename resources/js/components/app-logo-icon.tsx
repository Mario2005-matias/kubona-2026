import type { SVGAttributes } from 'react';
import { Link } from '@inertiajs/react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {

    return (
        <div>
             <Link href="/" className='flex flex-row gap-2'>
                          <div className="flex gap-0.5">
                            <div className="w-1.5 h-7 bg-blue-950 rounded-sm" />
                            <div className="w-1.5 h-5 bg-blue-950 rounded-sm mt-2" />
                            <div className="w-1.5 h-7 bg-blue-950 rounded-sm" />
                          </div>
                          <span className="font-semibold text-lg">
                            KUBONA
                          </span>
                        </Link>
        </div>
    );
}
