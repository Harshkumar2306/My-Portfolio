"use client";

import Link from 'next/link';

export default function AxiomV1CaseStudy() {
  return (
    <main style={{ paddingBottom: 'var(--space-16)', backgroundColor: 'var(--bg-color)', height: '100dvh', overflowY: 'auto' }}>
      <div className="container" style={{ paddingTop: 'var(--space-8)' }}>
        <Link href="/?section=1" className="label" style={{ display: 'inline-block', marginBottom: 'var(--space-8)' }}>
          ← BACK TO PROJECT ARCHIVES
        </Link>
        
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <p className="label label-muted">MACHINE LEARNING ARCHITECTURE</p>
          <h1 className="title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>Axiom v1 (114M)</h1>
          <p className="subtitle" style={{ maxWidth: '800px', marginTop: 'var(--space-2)' }}>
            Post-Mortem & Deep Architecture Analysis
          </p>
        </div>

        <div className="body-text" style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
          <p>This document serves as a comprehensive, highly technical post-mortem of the legacy <strong>Axiom v1 (114M)</strong> model. It breaks down the exact neural architecture, the training mathematics, the hardware utilization, and the theoretical capabilities achieved by training 114 Million parameters on 15GB of raw data for 100,000 iterations.</p>
          
          <div style={{ borderLeft: '4px solid var(--violet)', paddingLeft: '1rem', marginTop: '1.5rem', marginBottom: '1.5rem', backgroundColor: 'rgba(124, 104, 201, 0.1)', padding: '1rem' }}>
            <strong>NOTE:</strong> This model is the architectural equivalent of OpenAI's original GPT-2 (117M) and represents a perfectly scaled "Small Language Model" (SLM).
          </div>
        </div>

        <h2 className="title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 'var(--space-4)' }}>1. The Neural Architecture (114,000,000 Parameters)</h2>
        <div className="body-text" style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
          <p>To achieve exactly 114 Million parameters using a standard autoregressive Transformer decoder, the internal matrix dimensions must have been constructed as follows:</p>
          
          <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Matrix Dimensions</h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
            <li><strong>Vocab Size (V):</strong> ~50,257 (Standard GPT-2/Tiktoken BPE vocab)</li>
            <li><strong>Embedding Dimension (d_model):</strong> 768</li>
            <li><strong>Number of Layers (L):</strong> 12</li>
            <li><strong>Attention Heads (H):</strong> 12</li>
            <li><strong>Head Dimension (d_head):</strong> 64 (since 768 / 12 = 64)</li>
            <li><strong>Feed-Forward Dimension (d_ffn):</strong> 3072 (4 × d_model)</li>
            <li><strong>Context Length (C):</strong> Likely 512 or 1024 tokens.</li>
          </ul>
          
          <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Parameter Breakdown (Where the math comes from)</h3>
          <ol style={{ listStyleType: 'decimal', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
            <li><strong>Token Embeddings:</strong> 50,257 × 768 ≈ 38.6 Million parameters</li>
            <li><strong>Positional Embeddings:</strong> 1024 × 768 ≈ 0.7 Million parameters</li>
            <li><strong>Attention Weights (Per Layer):</strong> 4 × (768 × 768) ≈ 2.3 Million parameters</li>
            <li><strong>Feed-Forward Weights (Per Layer):</strong> 2 × (768 × 3072) ≈ 4.7 Million parameters</li>
            <li><strong>Total Per Layer:</strong> 7.0 Million parameters × 12 Layers = 84 Million parameters</li>
            <li><strong>Total Parameters:</strong> 38.6M (Embeddings) + 84M (Layers) ≈ <strong>~122 Million</strong> (Usually trimmed down to 114M by tying the output embedding weights to the input embedding weights, saving 38.6M parameters but adding LayerNorm biases).</li>
          </ol>
        </div>

        <h2 className="title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 'var(--space-4)' }}>2. The Training Mathematics</h2>
        <div className="body-text" style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
          <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>The Dataset (15 GB)</h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
            <li><strong>Binary Size:</strong> 15,000,000,000 bytes.</li>
            <li><strong>Token Math:</strong> Assuming standard 4-byte <code>uint32</code> tokenization, 15GB / 4 = 3.75 Billion Tokens.</li>
            <li><strong>Chinchilla Optimization:</strong> The DeepMind Chinchilla Scaling Laws state that a model should be trained on 20 tokens per parameter. For 114M parameters: 114M × 20 = 2.28 Billion Tokens.</li>
            <li><strong>Conclusion:</strong> You trained on 3.75 Billion tokens, which means the model was "over-trained" by roughly 1.6x. This is highly beneficial for small models, packing maximum grammatical density into a small parameter space.</li>
          </ul>

          <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>The Compute Run (100,000 Iterations)</h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
            <li><strong>Time per iteration:</strong> 1.5 to 1.6 seconds.</li>
            <li><strong>Total Training Time:</strong> 100,000 × 1.5s = 150,000 seconds ≈ <strong>55 Hours</strong>.</li>
            <li><strong>FLOPs (Floating Point Operations):</strong> A 114M parameter model doing a forward and backward pass requires roughly 6 × 114,000,000 FLOPs per token.</li>
            <li><strong>Tokens processed:</strong> If the batch size was 16 and context was 1024, it processed 16,384 tokens per step. 16,384 × 100,000 = 1.63 Billion tokens processed during the run.</li>
          </ul>
          
          <div style={{ borderLeft: '4px solid var(--violet)', paddingLeft: '1rem', marginTop: '1.5rem', marginBottom: '1.5rem', backgroundColor: 'rgba(124, 104, 201, 0.1)', padding: '1rem' }}>
            <strong>TIP: Why was it so fast?</strong> Standard Multi-Head Attention scales at O(N²) based on context length. Because the context length was likely small (1024) and the parameter count was extremely light (114M), the GPU Tensor Cores were never bottlenecked by VRAM bandwidth.
          </div>
        </div>

        <h2 className="title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 'var(--space-4)' }}>3. Theoretical Capabilities (What it Learned)</h2>
        <div className="body-text" style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
          <p>At 114 Million parameters, the AI's "brain" takes up only about <strong>228 Megabytes</strong> of physical VRAM space (in FP16).</p>
          
          <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>What it Excels At:</h3>
          <ol style={{ listStyleType: 'decimal', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
            <li><strong>Syntactic Perfection:</strong> 114M parameters is far beyond the threshold required to learn the English language. It understands nouns, verbs, adjectives, and complex sentence structures flawlessly.</li>
            <li><strong>Formatting:</strong> If the 15GB dataset contained code, the 114M model easily learned how to format Python, HTML, or JSON. It knows where brackets belong and how indentation works.</li>
            <li><strong>Local Coherence:</strong> It can generate 2 to 3 paragraphs of text that flow naturally from one sentence to the next.</li>
          </ol>

          <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>What it Fails At:</h3>
          <ol style={{ listStyleType: 'decimal', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
            <li><strong>World Knowledge (Trivia):</strong> 228 Megabytes is not enough space to compress Wikipedia. It cannot reliably remember historical dates, specific people, or geographical facts.</li>
            <li><strong>Logical Reasoning:</strong> It lacks the depth (layers) to perform multi-step logical deductions (e.g., solving word math problems or writing complex algorithms from scratch).</li>
            <li><strong>Hallucinations:</strong> When asked a factual question, it will confidently generate a syntactically perfect sentence containing completely fabricated information.</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
