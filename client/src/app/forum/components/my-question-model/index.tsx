// MyQuestionsModal.tsx
"use client";
import { Dispatch, SetStateAction, useState, useEffect } from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { IoMailUnread } from "react-icons/io5";
import { useGlobalState } from '@/context';
import { useRouter } from 'next/navigation'; // Import the useRouter hook


interface MyQuestionsModalProps {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    myQuestions: { id: string; doubt: string; answer?: string; userId: string }[];
    userId: string | undefined;
}

const MyQuestionsModal: React.FC<MyQuestionsModalProps> = ({ isOpen, setIsOpen, myQuestions, userId }) => {
    if (!isOpen) return null;

    const { auth } = useGlobalState();
    const router = useRouter(); // Initialize the router


    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setIsLoggedIn(!!auth.user);
    }, [auth.user]);

    const userName = auth.user?.name;
    const currentUserId = auth.user?.id;

    return (
        <div className="fixed inset-0 flex items-center justify-center z-10 bg-black bg-opacity-50">
            <div className="bg-white p-[12px] rounded-t-[12px] shadow-lg md:w-[400px] mx-auto w-full relative slide-up">
                <div className="flex justify-center gap-[60px] items-center">
                    <AiOutlineCloseCircle onClick={() => setIsOpen(false)} className="absolute top-4 right-6 text-2xl" />
                    <div className="text-[20px] font-[500]">My questions</div>
                </div>
                <hr className="h-[1px] mt-2 bg-[#B2B2B2] w-full" />

                <div className="my-[18px] h-[560px] overflow-y-scroll scrollbar-none mx-[12px] md:overflow-hidden">
                    {!isLoggedIn ? (
                        <div className="text-center text-[16px] font-[400]">
                            Please <span className="text-[#008080] cursor-pointer" onClick={() => router.push('/login')}>log in</span> to view your questions.
                        </div>
                    ) : myQuestions.filter((ques) => ques.userId === userId).length === 0 ? (
                        <div className="text-center text-[16px] font-[400]">
                            You have no questions. Ask a question to get started!
                        </div>
                    ) : (
                        myQuestions.filter((ques) => ques.userId === userId).map((q) => (
                            <div key={q.id} className="bg-gray-100 p-4 rounded-lg shadow-md relative border-[1px] border-[#7D7D7D] my-4">
                                <h2 className="text-[12px] font-[400] text-[#008080]">Question</h2>
                                <IoMailUnread className={`absolute top-3 right-5 text-2xl ${q.answer ? 'text-[#008080]' : 'text-gray-500'}`} />
                                <hr className="border-b my-2 border-[#C4C4C4]" />
                                <p className="text-[16px] font-[400]">{q.doubt}</p>

                                {q.answer && (
                                    <div className="mt-[18px] p-2 bg-gray-200 rounded-[12px]">
                                        <strong className="text-[12px] font-[400] text-[#008080]">Answer:</strong>
                                        <p className="text-[16px] font-[400]">{q.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>

            <style jsx>{`
                .slide-up {
                    position: fixed;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    transform: translateY(100%);
                    animation: slideUp 0.3s ease-out forwards;
                }

                @keyframes slideUp {
                    from {
                        transform: translateY(100%);
                    }
                    to {
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
};

export default MyQuestionsModal;
