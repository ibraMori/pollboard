import { useContext } from "react";
import { SocketContext } from "../socket/SocketContext";

function PollCard({ poll, hasVoted, onVote }) {
    const socket = useContext(SocketContext);

    const totalVotes = poll.votes.reduce((sum, vote) => sum + vote, 0);

    const handleVote = (optionIndex) => {
        if (hasVoted) return;

        socket.emit("poll:vote", {
            pollId: poll.id,
            optionIndex,
        });

        onVote(optionIndex);
    };

    return (
        <div className="poll-card">
            <h3>{poll.question}</h3>

            {poll.options.map((option, index) => {
                const voteCount = poll.votes[index];
                const percentage = totalVotes === 0 ? 0 : Math.round((voteCount / totalVotes) * 100);

                return (
                    <div className="poll-option" key={index}>
                        <div className="option-header">
                            <span>{option}</span>
                            <span>{voteCount} vote(s) - {percentage}%</span>
                        </div>

                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${percentage}%` }}
                            ></div>
                        </div>

                        <button
                            disabled={hasVoted}
                            onClick={() => handleVote(index)}
                        >
                            Voter
                        </button>
                    </div>
                );
            })}

            {hasVoted && <p className="voted-message">Vous avez déjà voté pour ce sondage.</p>}
        </div>
    );
}

export default PollCard;