"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGlobalState } from '@/context';
import Image from 'next/image';

export default function Header() {
    const pathname = usePathname();
    const { auth, setAuth } = useGlobalState();
    const isActive = (path: string) => pathname === path;

    const handleLogout = () => {
        setAuth({ user: null, token: "" });
        if (typeof window !== 'undefined') {
            localStorage.removeItem('auth');
        }
    };

    const icons: Record<string, string> = {
        "home-active": "/assets/svgs/home-icon-active.svg",
        "home-inactive": "/assets/svgs/home-icon-inactive.svg",
        "forum-active": "/assets/svgs/forum-icon-active.svg",
        "forum-inactive": "/assets/svgs/forum-icon-inactive.svg",
        "nearby-active": "/assets/svgs/nearby-icon-active.svg",
        "nearby-inactive": "/assets/svgs/nearby-icon-inactive.svg",
        "profile-active": "/assets/svgs/profile-active.svg",
        "profile-inactive": "/assets/svgs/profile-inactive.svg",
    };

    return (
        <div className='w-full'>
            {/* Navigation Bar */}
            {/* <nav className="hidden lg:flex sticky top-0 py-4 px-[20px] lg:px-[100px] justify-between items-center bg-[var(--primary-color)] z-50">
                <Link href="/" className="flex items-center">
                    <p className="font-medium text-xl ml-2 uppercase text-white">Logo</p>
                </Link>

                <div className="hidden lg:flex justify-center items-center list-none">
                    <li className={`px-6 ${isActive('/') ? 'text-black font-medium' : 'text-white'}`}>
                        <Link href="/">Home</Link>
                    </li>
                    <li className={`px-6 ${isActive('/forum') ? 'text-black font-medium' : 'text-white'}`}>
                        <Link href="/forum">Forum</Link>
                    </li>
                    <li className={`px-6 ${isActive('/nearby') ? 'text-black font-medium' : 'text-white'}`}>
                        <Link href="/nearby">Nearby</Link>
                    </li>
                    <li className={`px-6 ${isActive('/profile') ? 'text-black font-medium' : 'text-white'}`}>
                        <Link href="/profile">Profile</Link>
                    </li>
                </div>
            </nav> */}

            {/* Bottom Sticky Navigation */}
            <div
                className={`${pathname.startsWith("/hotels/") ? "hidden" : "block"
                    } bg-white fixed bottom-0 w-full md:w-[400px] flex justify-around items-center py-2 px-[20px] z-20`}
            >
                {[
                    { path: "/", label: "Home", icon: "home", width: 29, height: 48 },
                    { path: "/forum", label: "Forum", icon: "forum", width: 29, height: 48 },
                    { path: "/nearby", label: "Nearby", icon: "nearby", width: 20, height: 22 },
                    { path: auth?.user?.name ? "/profile" : "/login", label: auth?.user?.name ? "Profile" : "Login", icon: "profile", width: 20, height: 22 },
                ].map(({ path, label, icon, width, height }) => (
                    <Link href={path} key={icon}>
                        <div
                            className={`px-6 flex items-center flex-col ${isActive(path) ? 'text-[#EF6307] font-medium' : 'text-[#2B2B2B]'
                                }`}
                        >
                            <Image priority
                                src={isActive(path) ? icons[`${icon}-active`] : icons[`${icon}-inactive`]}
                                alt={`${label} Icon`}
                                width={width}
                                height={height}
                            />
                            {label === "Nearby" && <div className='leading-normal text-[10px] font-[500]'>{label}</div>}
                            {label === "Login" && <div className='leading-normal text-[10px] font-[500]'>{label}</div>}
                            {label === "Profile" && <div className='leading-normal text-[10px] font-[500]'>{label}</div>}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
