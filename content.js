/* ==========================================================================
   EDIT THIS FILE to update the website. You never need to touch index.html.

   HOW TO ADD A NEWS ITEM
   Copy any line in NEWS, paste it at the TOP of the list (newest first),
   and change the date and text. Links use [link text](https://address).
   For italics write <em>like this</em>.

   HOW TO ADD A PUBLICATION
   Copy a whole { ... } block in PUBLICATIONS, paste it at the TOP, then edit.
   - badge:    optional label next to the title, e.g. "Best Paper Award". Use "" for none.
   - authors:  plain text. "Vishakha Lall" is bolded automatically.
               To link a co-author write [Name](https://their-page).
   - links:    [["Label", "https://address"], ["Label 2", "https://address2"]]
   - abstract: optional. Use "" to hide the Abstract toggle.

   Keep the commas at the end of each line and each block, and keep the quotes.
   ========================================================================== */

const NEWS = [
  { date: "Nov 2026", text: "Selected as one of the Champions of AI at A*STAR." },
  { date: "Oct 2026", text: "Attended the Stanford Trust and Safety Research Conference 2026. I wrote up the trip in [Notes from the Bay Area](https://medium.com/@vishakha-lall/notes-from-the-bay-area-e41864900665)." },
  { date: "Apr 2026", text: "Won Second Prize in the research poster competition at SMRCxMTEC/ICMASS 2026 ([poster](https://drive.google.com/file/d/1UzgF8nsMJZMUHh95EBgJldT2j133m0uo/view?usp=sharing))." },
  { date: "Apr 2026", text: "Presented [<em>Computer Vision Based Early Detection of Container Loss at Sea</em>](https://iopscience.iop.org/article/10.1088/1742-6596/3299/1/012012/meta) at SMRCxMTEC/ICMASS 2026." },
  { date: "Mar 2026", text: "Judged the AI, Robotics & Intelligent Machines category at the [Singapore Science and Engineering Fair (SSEF 2026)](https://sites.google.com/moe.edu.sg/ssef/home), which is affiliated with the [International Science and Engineering Fair](https://www.societyforscience.org/isef/). SSEF winners go on to compete at ISEF." },
  { date: "Dec 2025", text: "Won the Best Paper Award for [<em>Eyes on Target: Gaze-Aware Object Detection in Egocentric Video</em>](https://ieeexplore.ieee.org/abstract/document/11423387/) at RAAI 2025." },
  { date: "Nov 2025", text: "Presented [<em>Dynamic Stress Detection: A Study of Temporal Progression Modelling of Stress in Speech</em>](https://ieeexplore.ieee.org/abstract/document/11416504) at CogMI 2025." },
  { date: "Oct 2025", text: "Gave three paper presentations at CW 2025, two as first author, including [<em>Prompt-and-Check: Using Large Language Models to Evaluate Communication Protocol Compliance in Simulation-Based Training</em>](https://ieeexplore.ieee.org/abstract/document/11455432) and [<em>Enhancing Egocentric Object Detection in Static Environments using Graph-based Spatial Anomaly Detection and Correction</em>](https://ieeexplore.ieee.org/abstract/document/11455396)." },
  { date: "Jul 2025", text: "Invited speaker at the AI in Maritime Seminar hosted by the Nautical Institute (Singapore)." },
  { date: "Apr 2025", text: "Won Second Prize in the research poster competition at SMRC 2025 ([poster](https://drive.google.com/file/d/1QGPgx0SRBaaYddlYBAdEvY_E3j4MHTRd/view?usp=share_link))." },
  { date: "Apr 2025", text: "Invited speaker at the Singapore Maritime Week 2025 Tech Stage, [covered by The Straits Times](https://www.straitstimes.com/business/spore-taking-the-lead-in-training-maritime-professionals-to-handle-greener-but-hazardous-fuels)." },
  { date: "Oct 2024", text: "Presented [<em>Contextual Biasing to Improve Domain-specific Custom Vocabulary Audio Transcription without Explicit Fine-Tuning of Whisper Model</em>](https://ieeexplore.ieee.org/abstract/document/10800265) at MLNLP 2024." },
  { date: "Feb 2024", text: "Sailed a tugboat!" },
  { date: "Jul 2023", text: "Commencement ceremony! Graduated from the NUS School of Computing with a Master’s in Computing, specialising in Artificial Intelligence." },
  { date: "Aug 2022", text: "Started the Master’s programme at the NUS School of Computing." },
];

const PUBLICATIONS = [
  {
    title: "Computer Vision Based Early Detection of Container Loss at Sea",
    badge: "Poster prize",   // optional, leave "" for none
    authors: "Vishakha Lall, Stanley S Pinto, Chu Xing Peng, Wu Kaiwen",
    venue: "SMRCxMTEC/ICMASS 2026",
    links: [["Conference Proceedings", "https://iopscience.iop.org/article/10.1088/1742-6596/3299/1/012012/meta"], ["Poster", "https://drive.google.com/file/d/1UzgF8nsMJZMUHh95EBgJldT2j133m0uo/view?usp=sharing"]],
    abstract: "Containerised shipping underpins global trade, yet container loss at sea remains a persistent safety, environmental, and economic challenge. Despite compliance with Cargo Securing Manuals, dynamic maritime conditions such as vessel motion, wind loading, and severe sea states can progressively destabilise container stacks, leading to overboard losses. With the new International Maritime Organisation’s (IMO) mandatory reporting requirements for lost containers, there is an urgent need for a reliable, evidence-based early detection solution for destabilised containers. This study showcases a low-cost, retrofittable computer vision–based system for early detection of destabilised containers using existing onboard cameras. The framework integrates object segmentation to isolate container stacks, temporal object tracking using optical flow and individual objects’ residual motion extraction to quantify relative movement. Experimental evaluation on real onboard ship footage demonstrates that the proposed pipeline effectively isolates container-level motion under challenging conditions of varying sea states and visibility conditions. By enabling early alerts for crew intervention and navigational adjustment, the proposed approach enhances cargo safety, operational resilience, and regulatory compliance.",
  },
  {
    title: "Eyes on Target: Gaze-Aware Object Detection in Egocentric Video",
    badge: "Best Paper Award",   // optional, leave "" for none
    authors: "Vishakha Lall, [Yisi Liu](https://scholar.google.com/citations?user=IDel-IgAAAAJ&hl=en)",
    venue: "RAAI 2025",
    links: [["Conference Proceedings", "https://ieeexplore.ieee.org/abstract/document/11423387/"], ["arXiv", "https://arxiv.org/abs/2511.01237"], ["Slides", "https://docs.google.com/presentation/d/1Ehjq_gVWzQ7y7cGlR_wYvNZryVG5Dflr/edit?usp=share_link&ouid=104956223717131251111&rtpof=true&sd=true"]],
    abstract: "Human gaze offers rich supervisory signals for understanding visual attention in complex visual environments. In this paper, we propose Eyes on Target, a novel depth-aware and gaze-guided object detection framework designed for egocentric videos. Our approach injects gaze-derived features into the attention mechanism of a Vision Transformer (ViT), effectively biasing spatial feature selection toward human-attended regions. Unlike traditional object detectors that treat all regions equally, our method emphasises viewer-prioritised areas to enhance object detection. We validate our method on an egocentric simulator dataset where human visual attention is critical for task assessment, illustrating its potential in evaluating human performance in simulation scenarios. We evaluate the effectiveness of our gaze-integrated model through extensive experiments and ablation studies, demonstrating consistent gains in detection accuracy over gaze-agnostic baselines on both the custom simulator dataset and public benchmarks, including Ego4D Ego-Motion and Ego-CH-Gaze datasets. To interpret model behaviour, we also introduce a gaze-aware attention head importance metric, revealing how gaze cues modulate transformer attention dynamics.",
  },
  {
    title: "Dynamic Stress Detection: A Study of Temporal Progression Modelling of Stress in Speech",
    badge: "",   // optional, leave "" for none
    authors: "Vishakha Lall, [Yisi Liu](https://scholar.google.com/citations?user=IDel-IgAAAAJ&hl=en)",
    venue: "CogMI 2025",
    links: [["Conference Proceedings", "https://ieeexplore.ieee.org/abstract/document/11416504"], ["arXiv", "https://arxiv.org/abs/2510.08586"], ["Slides", "https://docs.google.com/presentation/d/1pdXJlfcvAwX0MWrdYTeL6NN3aLNM9a8Q/edit?usp=share_link&ouid=104956223717131251111&rtpof=true&sd=true"]],
    abstract: "Detecting psychological stress from speech is critical in high-pressure settings. While prior work has leveraged acoustic features for stress detection, most treat stress as a static label. In this work, we model stress as a temporally evolving phenomenon influenced by historical emotional state. We propose a dynamic labelling strategy that derives fine-grained stress annotations from emotional labels and introduce cross-attention-based sequential models—a Unidirectional LSTM and a Transformer Encoder—to capture temporal stress progression. Our approach achieves notable accuracy gains on MuSE (+5%) and StressID (+18%) over existing baselines, and generalises well to a custom real-world dataset. These results highlight the value of modelling stress as a dynamic construct in speech.",
  },
  {
    title: "Enhancing Egocentric Object Detection in Static Environments using Graph-based Spatial Anomaly Detection and Correction",
    badge: "",   // optional, leave "" for none
    authors: "Vishakha Lall, [Yisi Liu](https://scholar.google.com/citations?user=IDel-IgAAAAJ&hl=en)",
    venue: "CW 2025",
    links: [["Conference Proceedings", "https://ieeexplore.ieee.org/abstract/document/11455396"], ["arXiv", "https://arxiv.org/abs/2508.07624"], ["Slides", "https://docs.google.com/presentation/d/1SGEmjaQHCRY10EYTrqudlJcUxQ-OSOgQ/edit?usp=sharing&ouid=104956223717131251111&rtpof=true&sd=true"]],
    abstract: "In many real-world applications involving static environments, the spatial layout of objects remains consistent across instances. However, state-of-the-art object detection models often fail to leverage this spatial prior, resulting in inconsistent predictions, missed detections, or misclassifications, particularly in cluttered or occluded scenes. In this work, we propose a graph-based post-processing pipeline that explicitly models the spatial relationships between objects to correct detection anomalies in egocentric frames. Using a graph neural network (GNN) trained on manually annotated data, our model identifies invalid object class labels and predicts corrected class labels based on their neighbourhood context. We evaluate our approach both as a standalone anomaly detection and correction framework and as a post-processing module for standard object detectors such as YOLOv7 and RT-DETR. Experiments demonstrate that incorporating this spatial reasoning significantly improves detection performance, with mAP@50 gains of up to 4%. This method highlights the potential of leveraging the environment’s spatial structure to improve reliability in object detection systems.",
  },
  {
    title: "Prompt-and-Check: Using Large Language Models to Evaluate Communication Protocol Compliance in Simulation-Based Training",
    badge: "",   // optional, leave "" for none
    authors: "Vishakha Lall, [Yisi Liu](https://scholar.google.com/citations?user=IDel-IgAAAAJ&hl=en)",
    venue: "CW 2025",
    links: [["Conference Proceedings", "https://ieeexplore.ieee.org/abstract/document/11455432"], ["arXiv", "https://arxiv.org/abs/2508.08652"], ["Slides", "https://docs.google.com/presentation/d/1oc6MZYdSFnUq6kaMEtQtD6zAwh-_kjKv/edit?usp=sharing&ouid=104956223717131251111&rtpof=true&sd=true"]],
    abstract: "Accurate evaluation of procedural communication compliance is essential in simulation-based training, particularly in safety-critical domains where adherence to compliance checklists reflects operational competence. This paper explores a lightweight, deployable approach using prompt-based inference with open-source large language models (LLMs) that can run efficiently on consumer-grade GPUs. We present Prompt-and-Check, a method that uses context-rich prompts to evaluate whether each checklist item in a protocol has been fulfilled, solely based on transcribed verbal exchanges. We perform a case study in the maritime domain with participants performing an identical simulation task, and experiment with models such as LLama 2 7B, LLaMA 3 8B and Mistral 7B, running locally on an RTX 4070 GPU. For each checklist item, a prompt incorporating relevant transcript excerpts is fed into the model, which outputs a compliance judgment. We assess model outputs against expert-annotated ground truth using classification accuracy and agreement scores. Our findings demonstrate that prompting enables effective context-aware reasoning without task-specific training. This study highlights the practical utility of LLMs in augmenting debriefing, performance feedback, and automated assessment in training environments.",
  },
  {
    title: "Contextual Biasing to Improve Domain-specific Custom Vocabulary Audio Transcription without Explicit Fine-Tuning of Whisper Model",
    badge: "Poster prize",   // optional, leave "" for none
    authors: "Vishakha Lall, [Yisi Liu](https://scholar.google.com/citations?user=IDel-IgAAAAJ&hl=en)",
    venue: "MLNLP 2024",
    links: [["Conference Proceedings", "https://ieeexplore.ieee.org/abstract/document/10800265"], ["arXiv", "https://arxiv.org/abs/2410.18363"], ["Slides", "https://docs.google.com/presentation/d/1I3WVqrSXLI73ki67SbzYKoxMt_tg5uB6/edit?usp=share_link&ouid=104956223717131251111&rtpof=true&sd=true"], ["Poster", "https://drive.google.com/file/d/1QGPgx0SRBaaYddlYBAdEvY_E3j4MHTRd/view?usp=share_link"]],
    abstract: "OpenAI’s Whisper Automated Speech Recognition model excels in generalizing across diverse datasets and domains. However, this broad adaptability can lead to diminished performance in tasks requiring recognition of specific vocabularies. Addressing this challenge typically involves fine-tuning the model, which demands extensive labeled audio data that is often difficult to acquire and unavailable for specific domains. In this study, we propose a method to enhance transcription accuracy without explicit fine-tuning or altering model parameters, using a relatively small training dataset. Our method leverages contextual biasing, to direct Whisper model’s output towards a specific vocabulary by integrating a neural-symbolic prefix tree structure to guide the model’s transcription output. To validate our approach, we conducted experiments using a validation dataset comprising maritime data collected within a simulated training environment. A comparison between the original Whisper models of varying parameter sizes and our biased model revealed a notable reduction in transcription word error rate and enhanced performance of downstream applications. Our findings suggest that this methodology holds promise for improving speech-to-text translation performance in domains characterized by limited vocabularies.",
  },
  {
    title: "A Mask Regional CNN Model for Segmenting Real Time Traffic Images",
    badge: "",   // optional, leave "" for none
    authors: "Vishakha Lall, Chitransh Gaurav, Rishabh Khanna, Waheed Nangigadda, [Satyasai Jagannath Nanda](https://scholar.google.com/citations?user=9Yu1aSgAAAAJ&hl=en)",
    venue: "ICCCNT 2018",
    links: [["Conference Proceedings", "https://ieeexplore.ieee.org/document/8493883"], ["Slides", "https://docs.google.com/presentation/d/10d_7qLEV67TBJ34rj0Ht7zBamLkeOs8xgccaBjQKdkk/edit?usp=sharing"], ["Code", "https://github.com/vishakha-lall/Classification_using_Deep_Learning_Networks"]],
    abstract: "This paper deals with real time segmentation of traffic images using a Mask R-CNN model. The aim is to improve the performance of real time image segmentation, so that it can be effective even with noisy images captured by traffic cameras. The approach developed here comprises of image pre-processing, object detection followed by segmentation. Mask R-CNN model not only segments the image, but also surrounds the image with bounding boxes and assigns class names to the individual objects e.g. Car, Truck, Bus, Bicycle, Person etc. The model is trained with the annotated MS COCO Training dataset. To improve the performance of Mask R-CNN over noisy images, here pre-processing algorithms like Non Local Means (NLM) filter denoising and Median filter denoising are used. The testing is carried out on a subset of MS COCO Test dataset which comprises of only traffic images. The improved performance is demonstrated using parameters: increased correct object detections and corresponding confidence value, reduced incorrect object detections and corresponding confidence value, and an overall enhanced segment mask area accuracy.",
  },
];

/* Awards: newest first. Same [text](link) format as news. */
const AWARDS = [
  { title: "2nd Prize, Research Poster Competition", detail: "SMRCxMTEC/ICMASS 2026, April 2026. [Poster](https://drive.google.com/file/d/1UzgF8nsMJZMUHh95EBgJldT2j133m0uo/view?usp=sharing)" },
  { title: "Best Paper Award", detail: "RAAI 2025, December 2025, for [<em>Eyes on Target: Gaze-Aware Object Detection in Egocentric Video</em>](https://ieeexplore.ieee.org/abstract/document/11423387/)." },
  { title: "2nd Prize, Research Poster Competition", detail: "SMRC 2025, April 2025. [Poster](https://drive.google.com/file/d/1QGPgx0SRBaaYddlYBAdEvY_E3j4MHTRd/view?usp=share_link)" },
  { title: "Patent", detail: "2019. Filed [Blockchain storage and correction of sequential data](https://patents.justia.com/patent/11522726) with Fidelity Investments." },
  { title: "Inspiring Innovator", detail: "Anita's Moonshot Codeathon, April 2018. [Results](https://challengerocket.com/anitasmoonshot/results) · [Blog post](https://medium.com/lean-in-women-in-tech-india/how-i-became-the-inspiring-innovator-in-anita-s-moonshot-codeathon-3dafb9d9db22)" },
  { title: "Scholarship America Recipient", detail: "2015 to 2018." },
];
