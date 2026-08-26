import { useState } from 'react';
import { useApp } from '../AppContext';


export default function AIAssistantScreen() {
  
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const { closeOverlay } = useApp();

  const askAI = (text: string) => {
    setQuestion(text);

    const q = text.toLowerCase();

    if (q.includes('price')) {
      setAnswer(
        'Your estimated product cost is ₹1,080. Based on the prototype market signal, ₹1,550 is a balanced recommended price.'
      );
    } else if (q.includes('demand') || q.includes('sell')) {
      setAnswer(
        'Handloom cotton products are showing strong interest in the prototype demand signals. Consider adding related cotton products.'
      );
    } else if (q.includes('image')) {
      setAnswer(
        'You can describe exactly how you want your product image edited. For example: “Remove the background and use a warm neutral studio background.”'
      );
    } else {
      setAnswer(
        'I can help you with pricing, demand, product ideas, image improvement, catalog quality and B2B preparation.'
      );
    }
  };

  const suggestions = [
    'What should I sell next?',
    'Is my price reasonable?',
    'How can I improve my image?',
    'What products are in demand?',
  ];

  return (
    <div style={{
      height: '100%',
      background: '#FAF6EE',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        padding: '18px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 15,
      }}>
        
          <button
  type="button"
  onClick={closeOverlay}
          style={{
            border: 'none',
            background: 'white',
            borderRadius: 12,
            padding: '10px 14px',
          }}
        >
          ←
        </button>

        <div>
          <strong>ShilpSetu Assistant</strong>
          <div style={{ fontSize: 12, color: '#6B806F' }}>
            Your AI business guide
          </div>
        </div>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: 20,
      }}>
        <div style={{
          background: '#E8F0E9',
          padding: 16,
          borderRadius: 18,
          marginBottom: 18,
        }}>
          <strong>How can I help your business today?</strong>

          <p style={{ color: '#666', lineHeight: 1.5 }}>
            Ask me about pricing, demand, product ideas, images or catalog
            improvements.
          </p>
        </div>

        {answer && (
          <div>
            <div style={{
              background: '#315C45',
              color: 'white',
              padding: 14,
              borderRadius: 16,
              marginBottom: 10,
            }}>
              {question}
            </div>

            <div style={{
              background: 'white',
              padding: 16,
              borderRadius: 16,
              marginBottom: 20,
              lineHeight: 1.5,
            }}>
              {answer}
            </div>
          </div>
        )}

        <p style={{ fontWeight: 700 }}>Quick questions</p>

        {suggestions.map((item) => (
          <button
            key={item}
            onClick={() => askAI(item)}
            style={{
              width: '100%',
              padding: 15,
              marginBottom: 10,
              textAlign: 'left',
              border: 'none',
              borderRadius: 14,
              background: 'white',
              cursor: 'pointer',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div style={{
        padding: 15,
        background: 'white',
        display: 'flex',
        gap: 8,
      }}>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask ShilpSetu..."
          style={{
            flex: 1,
            padding: 13,
            border: '1px solid #ddd',
            borderRadius: 12,
          }}
        />

        <button
          onClick={() => askAI(question)}
          style={{
            border: 'none',
            borderRadius: 12,
            padding: '0 16px',
            background: '#315C45',
            color: 'white',
            fontWeight: 700,
          }}
        >
          Ask
        </button>
      </div>
    </div>
  );
}