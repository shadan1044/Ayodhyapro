import { useState } from "react";
import moment from "moment";
import Link from "next/link";


interface FAQListProps {
    questions: {
        id: string;
        doubt: string;
        answer?: string;
        createdAt: string;
        user: { name: string };
    }[];
    role: string | undefined;
    handleAnswerSubmit: (questionId: string) => void;
    answerInputs: { [key: string]: string };
    setAnswerInputs: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>;
}

const FAQList: React.FC<FAQListProps> = ({ questions, role, handleAnswerSubmit, answerInputs, setAnswerInputs }) => {
    const [expandedCards, setExpandedCards] = useState<{ [key: string]: boolean }>({});

    const toggleExpand = (id: string) => {
        setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    console.log(questions[0]);

    return (
        <div className="mt-[24px]">
            <h2 className="text-[16px] font-[700]">Frequently asked questions</h2>
            {role === "SUPERUSER" ? (
                questions
                    .filter((item) => item.user.name !== "System")
                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) // Sorting by latest createdAt
                    .map((question) => (
                        <div key={question.id} className="flex flex-col bg-[#F5F5F5] py-[16px] px-[8px] rounded-xl my-[12px] border-2 border-[#E3E3E3]">
                            <h3 className="font-medium flex justify-between items-end">
                                {question.user.name} <span className="text-xs">{moment(question.createdAt).format("MMMM DD, YYYY")}</span>
                            </h3>
                            <hr className="border-b my-2 border-[#C4C4C4]" />
                            <h3 className="font-medium">{question.doubt}</h3>

                            {question.answer && (
                                <div className="mt-4 p-4 bg-gray-200 rounded-lg">
                                    <strong>Answer:</strong>
                                    <p style={{ whiteSpace: "pre-line" }}>{question.answer}</p>
                                </div>
                            )}

                            <div className="mt-4">
                                <textarea
                                    rows={3}
                                    placeholder="Answer this question..."
                                    value={answerInputs[question.id] || ""}
                                    onChange={(e) => setAnswerInputs((prev) => ({ ...prev, [question.id]: e.target.value }))}
                                    className="w-full p-2 rounded-md border border-gray-300"
                                />
                                <button
                                    onClick={() => handleAnswerSubmit(question.id)}
                                    className="bg-[var(--primary-color)] text-white py-2 px-4 rounded mt-2"
                                >
                                    Submit Answer
                                </button>
                            </div>
                        </div>
                    ))
            ) : (
                questions.map((question, index) => (
                    <Link href={`faqs/${question.id}`}>
                        <div
                            key={question.id}
                            className={`min-h-[132px] flex flex-col bg-[#F5F5F5] py-[16px] px-[8px] rounded-[12px] my-[12px] border-[1px] border-[#7D7D7D] cursor-pointer ${expandedCards[question.id] ? "max-h-full" : "max-h-[150px] overflow-hidden"
                                }`}
                        // onClick={() => toggleExpand(question.id)}
                        >
                            <h3 className="text-[16px] font-[500]">{question.doubt}</h3>
                            <hr className="h-[1px] mt-[8px] border-[#C4C4C4]" />

                            <div className="mt-[18px] text-[12px] font-[400] text-[#7D7D7D]">
                                {/* For the last question, restrict the answer to a single line with ellipsis */}
                                <div
                                    dangerouslySetInnerHTML={{ __html: question.answer || "" }}
                                    className={`${!expandedCards[question.id]
                                        ? index === questions.length - 1 || index === 0
                                            ? "line-clamp-1"
                                            : "line-clamp-3"
                                        : ""
                                        }`}
                                />
                            </div>
                        </div>
                    </Link>
                ))
            )}
        </div>
    );
};

export default FAQList;
