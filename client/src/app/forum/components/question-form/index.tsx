// AskQuestionForm.tsx
import Image from 'next/image';
import { useEffect, useState } from 'react';

import { useGlobalState } from '@/context';
import { useRouter } from 'next/navigation'; // Import the useRouter hook

interface Question {
    createdAt: string;
    id: string;
    doubt: string;
    answer?: string;
    user: { name: string };
    userId: string;
}


interface AskQuestionFormProps {
    questionInput: string;
    setQuestionInput: (value: string) => void;
    addQuestion: () => void;
    editQuestion: () => void;
    formFocused: boolean;
    setFormFocused: (value: boolean) => void;
    myQuestions: Question[]
}

const AskQuestionForm: React.FC<AskQuestionFormProps> = ({ myQuestions, questionInput, setQuestionInput, addQuestion, editQuestion, formFocused, setFormFocused }) => {
    const [submitType, setSubmitType] = useState<String>('');

    useEffect(() => {
        if (myQuestions.some((item) => { return item.doubt === questionInput })) {
            return setSubmitType("edit");
        };
        return setSubmitType("post");
    }, [formFocused]);


    const { auth } = useGlobalState();
    const router = useRouter(); // Initialize the router


    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setIsLoggedIn(!!auth.user);
    }, [auth.user]);

    const userName = auth.user?.name;
    const currentUserId = auth.user?.id;



    return (
        <div
            className={`relative py-[24px] bg-[#F5F5F5] flex flex-col justify-between items-start px-[16px] rounded-[12px] transition-all duration-300 ${formFocused ? 'h-[280px] custom-shadow' : 'h-[202px] shadow-xl'}`}
        >
            <div className="w-full flex flex-col justify-center items-start">

                {isLoggedIn ? (
                    <>
                        <textarea
                            aria-multiline
                            placeholder="Ask your question here..."
                            value={questionInput}
                            onChange={(e) => setQuestionInput(e.target.value)}
                            className="w-full h-[21px] bg-[#F5F5F5] text-[12px] font-[400] focus:outline-none overflow-hidden resize-none leading-[16px] p-1"
                            onFocus={() => setFormFocused(true)} // Handle focus on the textarea
                        />
                        {questionInput === '' && (
                            // <Image priority src='/assets/svgs/border.svg' alt='border decoration' height={0} width={300} className='w-full' />
                            <div style={{ backgroundColor: '#D3D3D3', height: '2px', width: '100%', borderRadius: '100px'  }} />
                        )}
                    </>
                ) : (
                    <div className="text-center text-[16px] font-[400] m-auto mt-[60px]">
                        Please <span className="text-[#008080] cursor-pointer" onClick={() => router.push('/login')}>log in</span> to ask a question.
                    </div>
                )}


                {/* Centered Button */}
                {formFocused && (
                    <button
                        onClick={() => {
                            submitType === "post" ? addQuestion() : editQuestion();
                            setFormFocused(false); // Close form after submission
                        }}
                        disabled={questionInput === ''}
                        className={`${questionInput === '' ? 'text-[#B5B5B5] opacity-[0.4]' : 'bg-[#EF6307] border-none text-[#F2F2F2]'} text-[16px] font-[500] absolute border-[2px] border-[#B5B5B5] top-[310px] left-1/2 transform -translate-x-1/2 px-[68px] py-[16px] rounded-[8px]`}
                    >
                        Post
                    </button>
                )}
            </div>

            <style jsx>{`
                .custom-shadow {
                    box-shadow: 0px 116px 32px rgba(0, 0, 0, 0), 
                                0px 74px 30px rgba(0, 0, 0, 0.01), 
                                0px 42px 25px rgba(0, 0, 0, 0.05), 
                                0px 19px 19px rgba(0, 0, 0, 0.09), 
                                0px 5px 10px rgba(0, 0, 0, 0.1);
                }
            `}</style>
        </div>
    );
};

export default AskQuestionForm;
