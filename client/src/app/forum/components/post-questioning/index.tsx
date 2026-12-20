'use client';
import GreenTick from "./tick-gif";
import Image from "next/image";





interface Question {
    createdAt: string;
    id: string;
    doubt: string;
    answer?: string;
    user: { name: string };
    userId: string;
}

interface PostQuestioningProps {
    question: Question;
    setFormFocused: (value: boolean) => void;
    setQuestionSubmitted: (value: boolean) => void;
    setQuestionInput: (value: string) => void;
}

export default function PostQuestioning({ setQuestionInput, question, setFormFocused, setQuestionSubmitted }: PostQuestioningProps) {

    function handleBackToForum() {
        setQuestionSubmitted(false);
        setFormFocused(false);
    }
    function handleAskAnotherQuestion() {
        setQuestionSubmitted(false);
        setFormFocused(true);
    }
    function handleEditQuestion() {
        setQuestionInput(question?.doubt);
        setQuestionSubmitted(false);
        setFormFocused(true);
    }

    return (
        <div className="flex flex-col justify-start items-center">
            <div
                className="h-[140px] overflow-auto border-[1px] border-[#7D7D7D] w-full flex flex-col justify-start px-[16px] py-[8px] rounded-[12px] bg-[#F5F5F5]"
                style={{
                    boxShadow: '0px 94px 26px 0px rgba(84, 84, 84, 0.00), 0px 60px 24px 0px rgba(84, 84, 84, 0.01), 0px 34px 20px 0px rgba(84, 84, 84, 0.05), 0px 15px 15px 0px rgba(84, 84, 84, 0.09), 0px 4px 8px 0px rgba(84, 84, 84, 0.1)',
                }}
            >
                <div className="flex flex-col justify-start px-[4px]">
                    <div className="flex mb-[4px] justify-between items-center">
                        <div className="text-[#008080] text-[12px] font-[400]">Question</div>
                        <button onClick={handleEditQuestion}>
                            <Image priority src='/assets/svgs/question_edit.svg' height={24} width={24} alt='edit button' />
                        </button>
                    </div>
                    <div className="w-full h-[2px] bg-[#C4C4C4]"></div>
                    <div className="text-[#2B2B2B] text-[16px] font-[400] leading-[16px] mt-[20px]">{question?.doubt}</div>
                </div>
            </div>
            <div className="mt-[92px]">
                <GreenTick />
            </div>
            <div className="text-[#2B2B2B] text-[16px] font-[400] mt-[102px] text-center">We will get back to you in a few minutes</div>
            <div className="flex w-full justify-between mb-[32px] mt-[20px]">
                <button onClick={handleAskAnotherQuestion} className="h-[48px] min-w-[173px] text-[#7D7D7D] px-[15px] py-[16px] rounded-[12px] border-[2px] border-[#7D7D7D] text-[14px] font-[500] leading-[14px]">Ask another question</button>
                <button onClick={handleBackToForum} className="h-[48px] min-w-[172px] px-[31px] py-[16px] rounded-[12px] bg-[#EF6307] text-[#F2F2F2] text-[16px] font-[500] leading-[16px]">Back to Forum</button>
            </div>
        </div>
    )
}


