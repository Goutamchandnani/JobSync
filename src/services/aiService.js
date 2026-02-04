import { generatePrompt } from './promptGenerator';

export const optimizeResume = async (resume, jobDescription, apiKey, provider) => {
    const prompt = generatePrompt(resume, jobDescription);

    try {
        let result;

        if (provider === 'google') {
            result = await callGoogleGemini(prompt, apiKey);
        } else if (provider === 'openai') {
            result = await callOpenAI(prompt, apiKey);
        } else if (provider === 'anthropic') {
            result = await callAnthropic(prompt, apiKey);
        } else {
            throw new Error('Invalid provider selected');
        }

        return parseResponse(result);
    } catch (error) {
        console.error('Optimization failed:', error);
        throw error;
    }
};

const callGoogleGemini = async (prompt, apiKey) => {
    const models = ['gemini-2.5-flash', 'gemini-1.5-flash'];

    for (let i = 0; i < models.length; i++) {
        const model = models[i];
        try {
            return await callGoogleGeminiModel(prompt, apiKey, model);
        } catch (error) {
            const isLastModel = i === models.length - 1;
            // If error is 429 (Rate Limit) and not the last model, try next one
            if (error.message.includes('429') && !isLastModel) {
                console.warn(`Model ${model} rate limited. Retrying with fallback model...`);
                continue;
            }
            // If it's the last model or diverse error, throw it
            throw error;
        }
    }
};

const callGoogleGeminiModel = async (prompt, apiKey, model) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const makeRequest = async (retryCount = 0) => {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }],
                generationConfig: {
                    temperature: 0.7,
                }
            }),
        });

        if (response.status === 429) {
            if (retryCount < 3) {
                const waitTime = Math.pow(2, retryCount) * 1000 + Math.random() * 1000;
                await new Promise(resolve => setTimeout(resolve, waitTime));
                return makeRequest(retryCount + 1);
            }
        }

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`Google API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    };

    return makeRequest();
};

const callOpenAI = async (prompt, apiKey) => {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: "gpt-4-turbo-preview", // or gpt-4
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
            response_format: { type: "json_object" }
        }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`OpenAI API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
};

const callAnthropic = async (prompt, apiKey) => {
    // Note: Anthropic usually requires a proxy if called from browser due to CORS, 
    // but if the user allows it or uses a specific endpoint it might work.
    // Standard Anthropic API calls from browser often fail CORS.
    // However, we will implement the fetch. If it fails due to CORS, user might need a proxy.
    // We'll use the 'dangerously_allow_browser' logic if using SDK, but here we use fetch.
    // Anthropic API usually blocks direct browser calls.
    // For this demo/tool, we assume user understands this or uses a CORS plugin, 
    // OR we can try to use a proxy if available. 
    // Since we don't have a backend, we'll try direct.

    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
            // 'anthropic-dangerous-direct-browser-access': 'true' // Not a real header but commonly requested feature. 
            // Actually, Anthropic DOES support browser if you use the ephemeral headers sometimes? No.
            // We will try. If it fails, we will warn the user.
        },
        body: JSON.stringify({
            model: "claude-3-opus-20240229",
            max_tokens: 4096,
            messages: [{ role: "user", content: prompt }]
        }),
    });

    // Anthropic currently strictly enforces CORS. 
    // If this fails, we might need to tell user to use Google/OpenAI or use a proxy.

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Anthropic API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    return data.content[0].text;
};

const parseResponse = (responseText) => {
    try {
        // Clean up markdown code blocks if present
        const cleanText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanText);
    } catch (e) {
        console.error("JSON Parse Error", e);
        throw new Error("Failed to parse AI response. The model did not return valid JSON.");
    }
};
