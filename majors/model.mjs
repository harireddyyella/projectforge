// Model loading and inference run outside the page's main thread.
let model,lib;
self.onmessage=async({data})=>{
  const {vision,labels,pixels,lines}=data;
  const status=text=>postMessage({text});
  try{
    if(!model){
      status('Loading Transformers.js…');
      lib=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');
      lib.env.allowLocalModels=false;
      lib.env.backends.onnx.wasm.numThreads=1;
      const name=vision?'Xenova/clip-vit-base-patch32':'Xenova/distilbert-base-uncased-finetuned-sst-2-english';
      model=await lib.pipeline(vision?'zero-shot-image-classification':'sentiment-analysis',name,{
        device:'wasm',dtype:'q8',progress_callback:e=>{
          if(e.status==='progress'&&e.total>1000000)status('Loading model · '+Math.round(e.loaded/1e6)+' of '+Math.round(e.total/1e6)+' MB');
          if(e.status==='done')status('Preparing model…');
        }
      });
    }
    if(vision){
      status('Comparing the photo with '+labels.length+' categories…');
      const image=new lib.RawImage(pixels.data,pixels.width,pixels.height,4);
      const predictions=await model(image,labels);
      postMessage({predictions});
    }else{
      const predictions=[];
      for(const line of lines){
        status('Reading review '+(predictions.length+1)+' of '+lines.length+'…');
        const [result]=await model(line,{truncation:true,max_length:512});
        predictions.push(result);
      }
      postMessage({predictions});
    }
  }catch(e){model=null;postMessage({error:e.message})}
};
