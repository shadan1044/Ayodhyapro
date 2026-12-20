// FAQ.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useGlobalState } from '@/context';
import { toast } from 'react-toastify';
import Link from 'next/link';
import Image from 'next/image';
// import { hardcodedFAQs } from './data';
import MyQuestionsModal from './components/my-question-model';
import FAQList from './components/faq-list';
import AskQuestionForm from './components/question-form';
import PostQuestioning from './components/post-questioning';
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { useRouter } from 'next/navigation'; // Import the useRouter hook



interface Question {
    createdAt: string;
    id: string;
    doubt: string;
    answer?: string;
    user: { name: string };
    userId: string;
}

const FAQ = () => {
    const { auth } = useGlobalState();
    const formRef = useRef<HTMLDivElement>(null);


    const [isOpen, setIsOpen] = useState(false);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [myQuestions, setMyQuestions] = useState<Question[]>([]);
    const [questionInput, setQuestionInput] = useState('');
    const [answerInputs, setAnswerInputs] = useState<{ [key: string]: string }>({});
    const [formFocused, setFormFocused] = useState(false);
    const [questionSubmitted, setQuestionSubmitted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [resetTriggered, setResetTriggered] = useState(false); // Track if reset has happened

    const router = useRouter(); // Initialize the router


    // useEffect(() => {
    //     const fetchQuestions = async () => {
    //         try {
    //             const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/questions/get-all/${auth?.user?.id}`);
    //             if (auth?.user?.role === 'SUPERUSER') {
    //                 setQuestions([...hardcodedFAQs, ...response.data.questions]);
    //             } else {
    //                 setMyQuestions(response.data.questions);
    //                 setQuestions(hardcodedFAQs);
    //             }
    //         } catch (error) {
    //             console.error('Error fetching questions:', error);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //     if (auth?.user) {
    //         fetchQuestions();
    //     } else {
    //         setQuestions(hardcodedFAQs);
    //         setLoading(false);
    //     }
    // }, [auth]);


    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                // Fetch hardcodedFAQs from the forum API
                const hardcodedFAQsResponse = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/ghost/forum-all`);
                const hardcodedFAQs = hardcodedFAQsResponse.data.data;
                console.log(hardcodedFAQs);
                // Map the hardcodedFAQs into the Question format
                const mappedFAQs: Question[] = hardcodedFAQs.map((faq: any) => ({
                    createdAt: faq.createdAt || new Date().toISOString(), // Use the current date if not provided
                    id: faq.id || Math.random().toString(36).substring(2, 15), // Generate a unique ID if not provided
                    doubt: faq.title, // Map title to doubt (question)
                    answer: faq.html, // Map innerHTML to answer
                    user: { name: 'System' }, // Placeholder for user
                    userId: 'system', // Placeholder for userId
                }));

                if (auth?.user) {
                    // Fetch user-specific questions
                    const response = await axios.get(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/questions/get-all/${auth.user.id}`);

                    if (auth.user.role === 'SUPERUSER') {
                        setQuestions([...mappedFAQs, ...response.data.questions]);
                    } else {
                        setMyQuestions(response.data.questions);
                        setQuestions(mappedFAQs);
                    }
                } else {
                    setQuestions(mappedFAQs);
                }
            } catch (error) {
                console.error('Error fetching questions:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [auth]);



    // Handle clicking outside of the form
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (formRef.current && !formRef.current.contains(event.target as Node)) {
                setFormFocused(false);
            }
        };

        if (formFocused) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [formFocused]);



    const addQuestion = async () => {
        if (!auth?.user) {
            router.push('/login');
            // toast.error('Please sign up or log in to ask a question.');
            return;
        }

        if (questionInput.trim()) {
            try {
                setQuestionSubmitted(true); // Set questionSubmitted to true after submission
                const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/questions/ask`, { doubt: questionInput, userId: auth.user.id });
                setMyQuestions([...myQuestions, response.data.question]);
                setQuestionInput('');
            } catch (error) {
                console.error('Error adding question:', error);
            }
        }
    };

    const editQuestion = async () => {
        if (!auth?.user) {
            router.push('/login');
            // toast.error('Please sign up or log in to edit a question.');
            return;
        }

        if (questionInput.trim()) {
            try {
                // Send the PUT request to edit the question
                const response = await axios.put(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/questions/edit`, {
                    questionId: myQuestions[myQuestions.length - 1]?.id, // Assuming the last question needs to be edited
                    doubt: questionInput,
                    userId: auth.user.id,
                });

                // Update the question in the myQuestions list
                setMyQuestions(myQuestions.map((q) =>
                    q.id === response.data.question.id ? response.data.question : q
                ));

                // Clear the input and update submission status
                setQuestionInput('');
                setQuestionSubmitted(true); // Set questionSubmitted only after successful submission
                // toast.success('Question edited successfully.');
            } catch (error) {
                console.error('Error editing question:', error);
                toast.error('Failed to edit question. Please try again.');
            }
        }
    };


    const handleAnswerSubmit = async (questionId: string) => {
        const answer = answerInputs[questionId];
        if (!answer || !auth?.user?.id) return;

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/questions/answer`, {
                questionId,
                answer,
                userId: auth.user.id
            });

            setQuestions(questions.map(q =>
                q.id === questionId ? { ...q, answer: response.data.question.answer } : q
            ));
            setAnswerInputs(prev => ({ ...prev, [questionId]: '' }));
        } catch (error) {
            console.error('Error submitting answer:', error);
        }
    };

    if (loading) {
        return <>
            <Skeleton count={1} width={119} height={40} className="ml-[16px] mt-[16px] rounded-[8px]" />
            <Skeleton count={1} width={361} height={36} className="mx-[16px] mt-[34px] rounded-[8px]" />
            <Skeleton count={1} width={361} height={36} className="mx-[16px] mt-[34px] mb-[42px] rounded-[8px]" />
            <Skeleton count={10} width={361} height={204} className="mx-[16px] mb-[16px] rounded-[8px]" />
        </>;
    }

    const handleBackButtonClick = () => {
        if (questionSubmitted && !resetTriggered) {
            // Reset to initial layout first
            setQuestionInput("");
            setQuestionSubmitted(false);
            setFormFocused(false);
            setResetTriggered(true); // Mark reset as done
        } else {
            // On second click, redirect to home
            router.push('/');
        }
    };

    return (
        <div className="bg-[#F9F9F9] pt-[24px] px-[16px] mx-auto">
            {/* Back button should always be visible */}
            <div className='flex gap-[4px] mb-[24px] justify-start items-center text-[24px] font-[700]'>
                <button className="m-[8px] z-50" onClick={handleBackButtonClick}>
                    <Image priority src='/assets/svgs/back_arrow.svg' height={24} width={24} alt='back arrow' />
                </button>
                Forum
            </div>

            {
                questionSubmitted && (<PostQuestioning setQuestionInput={setQuestionInput} setQuestionSubmitted={setQuestionSubmitted} setFormFocused={setFormFocused} question={myQuestions[myQuestions.length - 1]} />)
            }

            {/* Only show this section when form is not focused and question has not been submitted */}
            {!formFocused && !questionSubmitted && (
                <div className="text-[16px] font-[700] mb-[12px] tracking-[-0.32px]">Need to ask something?</div>
            )}

            {/* Ask Question Form Component, hide when questionSubmitted is true */}
            {!questionSubmitted && (
                <div ref={formRef}> {/* Attach the ref to the form wrapper */}
                    <AskQuestionForm
                        myQuestions={myQuestions}
                        questionInput={questionInput}
                        setQuestionInput={setQuestionInput}
                        addQuestion={addQuestion}
                        editQuestion={editQuestion}
                        formFocused={formFocused}
                        setFormFocused={setFormFocused}
                    />
                </div>
            )}

            {/* Only show this section when form is not focused and question has not been submitted */}
            {!formFocused && !questionSubmitted && (
                <>
                    <div className="mt-[24px]">
                        <button
                            onClick={() => setIsOpen(true)}
                            className="bg-[#F5F5F5] p-[16px] rounded-[12px] w-full flex justify-between items-center border-[1px] border-[#7D7D7D]"
                        >
                            <div className='flex items-center justify-start gap-[16px]'>
                                <Image priority src='/assets/svgs/forum_questions.svg' alt='forum questions' height='24' width='24' />
                                <span className="text-[16px] font-[500]">My questions</span>
                            </div>
                            <Image priority src='/assets/svgs/down_arrow.svg' alt='down arrow' height='24' width='24' />
                        </button>
                    </div>

                    <FAQList
                        questions={questions}
                        role={auth?.user?.role}
                        handleAnswerSubmit={handleAnswerSubmit}
                        answerInputs={answerInputs}
                        setAnswerInputs={setAnswerInputs}
                    />
                </>
            )}

            <MyQuestionsModal
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                myQuestions={myQuestions}
                userId={auth?.user?.id}
            />
        </div>
    );
};

export default FAQ;