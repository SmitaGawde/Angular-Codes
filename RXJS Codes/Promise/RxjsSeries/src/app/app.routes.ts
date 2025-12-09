import { Routes } from '@angular/router';
import { PromiseComponent } from './promise/promise.component';
import { DatathroughpromiseComponent } from './datathroughpromise/datathroughpromise.component';
import { DatathroughasyncComponent } from './datathroughasync/datathroughasync.component';
import { DatathroughapiComponent } from './datathroughapi/datathroughapi.component';
import { ObservableComponent } from './observable/observable.component';
import { ListComponent } from './observable/list/list.component';
import { FromeventComponent } from './observable/fromevent/fromevent.component';
import { IntervalComponent } from './observable/interval/interval.component';
import { OffromComponent } from './observable/offrom/offrom.component';
import { ToarrayComponent } from './observable/toarray/toarray.component';
import { CustomObserverComponent } from './observable/custom-observer/custom-observer.component';
import { MapComponent } from './observable/map/map.component';
import { PluckComponent } from './observable/pluck/pluck.component';
import { FilterComponen } from './observable/filter/filter.component';
import { TapComponent } from './observable/tap/tap.component';
import { TakeComponent } from './observable/take/take.component';
import { RetryComponent } from './observable/retry/retry.component';
import { DebounceComponent } from './observable/debounce/debounce.component';
import { SubjectComponent } from './observable/subject/subject.component';
import { ReplaySubjectComponent } from './observable/replay-subject/replay-subject.component';
import { AsycSubjectComponent } from './observable/asyc-subject/asyc-subject.component';
import { ConcatComponent } from './observable/concat/concat.component';
import { MergeComponent } from './observable/merge/merge.component';
import { MergemapComponent } from './observable/mergemap/mergemap.component';
import { ConcatmapComponent } from './observable/concatmap/concatmap.component';
import { MobilenotificationComponent } from './observable/mobilenotification/mobilenotification.component';



export const routes: Routes = [
    {path:'promise',component:PromiseComponent},
    {path:'Datathroughpromise',component:DatathroughpromiseComponent},
    {path:'Datathroughasync',component:DatathroughasyncComponent},
    {path:'Datathroughapi',component:DatathroughapiComponent},
    {path:'Observable',component:ObservableComponent,children:[
        {path:"fromevent",component:FromeventComponent},
        {path:"interval",component:IntervalComponent},      
        {path:"Offrom",component:OffromComponent},    
        {path:"toarray",component:ToarrayComponent},   
        {path:"CustomObserver",component:CustomObserverComponent},    
        {path:"map",component:MapComponent},
        {path:"pluck",component:PluckComponent},      
        {path:"filter",component:FilterComponen},   
        {path:"tap",component:TapComponent},                            
        {path:"take",component:TakeComponent},     
        {path:"retry",component:RetryComponent},  
        {path:"debounce",component:DebounceComponent},          
        {path:"Subject",component:SubjectComponent},  
        {path:"ReplaySubject",component:ReplaySubjectComponent},  
        {path:"asyncSubject",component:AsycSubjectComponent},  
        {path:"concat",component:ConcatComponent},
        {path:"merge",component:MergeComponent},   
        {path:"mergemap",component:MergemapComponent},   
        {path:"concatmap",component:ConcatmapComponent},    
        {path:"mobilenotification",component:MobilenotificationComponent},                           
        {path:"",component:ListComponent},        
    ]},
    {path:"**",redirectTo:'promise'}
    
];
